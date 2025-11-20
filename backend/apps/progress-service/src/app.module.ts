import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { EnrollmentModule } from './modules/enrollment/enrollment.module';
import { LessonProgressModule } from './modules/lesson-progress/lesson-progress.module';
import { IntegrationModule } from './modules/integration/integration.module';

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
    EnrollmentModule,
    LessonProgressModule,
    IntegrationModule,
  ],
})
export class AppModule {}
