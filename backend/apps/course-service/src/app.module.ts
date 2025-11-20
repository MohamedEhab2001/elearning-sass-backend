import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { CourseModule } from './modules/course/course.module';
import { SectionModule } from './modules/section/section.module';
import { LessonModule } from './modules/lesson/lesson.module';

/**
 * Course Service - Handles course content and structure
 *
 * This service manages:
 * - Course CRUD operations
 * - Course content management (sections and lessons)
 * - Multi-tenant isolation (courses belong to tenants)
 * - Different lesson types (video, pdf, quiz, text)
 * - Admin operations for course management
 *
 * Integration points:
 * - Works with instructor-service for instructor details
 * - Will integrate with payment-service for course purchases
 * - Future: student enrollment and progress tracking
 */
@Module({
  imports: [
    AppConfigModule,
    // MongoDB connection for course service
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    CourseModule,
    SectionModule,
    LessonModule,
  ],
})
export class AppModule {}
