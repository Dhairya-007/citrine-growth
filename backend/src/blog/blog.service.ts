import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto, UpdateBlogDto } from './dto/blog.dto';

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  async findAll(params: { category?: string; search?: string; includeUnpublished?: boolean }) {
    const { category, search, includeUnpublished } = params;
    return this.prisma.blogPost.findMany({
      where: {
        ...(includeUnpublished ? {} : { published: true }),
        ...(category ? { category: { slug: category } } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { excerpt: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: { category: true, author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findBySlug(slug: string) {
    const post = await this.prisma.blogPost.findUnique({
      where: { slug },
      include: { category: true, author: { select: { name: true } } },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async findOne(id: string) {
    const post = await this.prisma.blogPost.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  private async uniqueSlug(title: string, ignoreId?: string) {
    const base = slugify(title);
    let slug = base;
    let i = 1;
    while (true) {
      const existing = await this.prisma.blogPost.findUnique({ where: { slug } });
      if (!existing || existing.id === ignoreId) return slug;
      slug = `${base}-${i++}`;
    }
  }

  async create(dto: CreateBlogDto, authorId: string) {
    return this.prisma.blogPost.create({
      data: {
        title: dto.title,
        slug: await this.uniqueSlug(dto.title),
        excerpt: dto.excerpt,
        content: dto.content,
        coverImage: dto.coverImage,
        readTime: dto.readTime ?? 5,
        published: dto.published ?? true,
        categoryId: dto.categoryId,
        authorId,
      },
      include: { category: true },
    });
  }

  async update(id: string, dto: UpdateBlogDto) {
    await this.findOne(id);
    return this.prisma.blogPost.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.title ? { slug: await this.uniqueSlug(dto.title, id) } : {}),
      },
      include: { category: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.blogPost.delete({ where: { id } });
    return { deleted: true };
  }
}
