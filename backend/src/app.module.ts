import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BlogModule } from './blog/blog.module';
import { CategoryModule } from './category/category.module';
import { ServiceModule } from './service/service.module';
import { TestimonialModule } from './testimonial/testimonial.module';
import { ProjectModule } from './project/project.module';
import { FaqModule } from './faq/faq.module';
import { StatModule } from './stat/stat.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    BlogModule,
    CategoryModule,
    ServiceModule,
    TestimonialModule,
    ProjectModule,
    FaqModule,
    StatModule,
    ContactModule,
  ],
})
export class AppModule {}
