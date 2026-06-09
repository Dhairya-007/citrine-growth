import { Controller, Get, Injectable, Module, Param, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServiceService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.service.findMany({ orderBy: { order: 'asc' } });
  }

  async findBySlug(slug: string) {
    const svc = await this.prisma.service.findUnique({ where: { slug } });
    if (!svc) throw new NotFoundException('Service not found');
    return svc;
  }
}

@Controller('services')
export class ServiceController {
  constructor(private readonly service: ServiceService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.service.findBySlug(slug);
  }
}

@Module({
  controllers: [ServiceController],
  providers: [ServiceService],
})
export class ServiceModule {}
