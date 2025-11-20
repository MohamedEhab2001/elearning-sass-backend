import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppConfigModule, AppConfigService } from '@app/config';
import { InstructorAnalyticsController } from './instructor-analytics.controller';
import { InstructorAnalyticsService } from './instructor-analytics.service';

@Module({
  imports: [
    AppConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'PROGRESS_SERVICE',
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('PROGRESS_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('PROGRESS_SERVICE_PORT') || 3007,
          },
        }),
        inject: [AppConfigService],
      },
    ]),
  ],
  controllers: [InstructorAnalyticsController],
  providers: [InstructorAnalyticsService],
})
export class InstructorAnalyticsModule {}
