import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FaqService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.faq.findMany({ orderBy: { order: 'asc' } });
  }
}

@Controller('faqs')
export class FaqController {
  constructor(private readonly service: FaqService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}

@Module({
  controllers: [FaqController],
  providers: [FaqService],
})
export class FaqModule {}
