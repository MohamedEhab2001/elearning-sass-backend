import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { CourseModule } from './modules/course/course.module';

// TODO: Future implementations:
// - Course content management (lessons, modules, etc.)
// - Student enrollment
// - Course progress tracking
// - Course analytics

@Module({
  imports: [
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    CourseModule,
  ],
})
export class AppModule {}
