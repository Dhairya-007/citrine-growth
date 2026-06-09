import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.stat.findMany({ orderBy: { order: 'asc' } });
  }
}

@Controller('stats')
export class StatController {
  constructor(private readonly service: StatService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}

@Module({
  controllers: [StatController],
  providers: [StatService],
})
export class StatModule {}
