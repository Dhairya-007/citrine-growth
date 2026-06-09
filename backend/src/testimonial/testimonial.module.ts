import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TestimonialService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.testimonial.findMany({ orderBy: { order: 'asc' } });
  }
}

@Controller('testimonials')
export class TestimonialController {
  constructor(private readonly service: TestimonialService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}

@Module({
  controllers: [TestimonialController],
  providers: [TestimonialService],
})
export class TestimonialModule {}
