import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppConfigModule, AppConfigService } from '@app/config';
import { CourseClientService } from './course-client.service';

@Module({
  imports: [
    AppConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'COURSE_SERVICE',
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('COURSE_SERVICE_HOST') || 'localhost',
            port: configService.get<number>('COURSE_SERVICE_PORT') || 3003,
          },
        }),
        inject: [AppConfigService],
      },
    ]),
  ],
  providers: [CourseClientService],
  exports: [CourseClientService],
})
export class IntegrationModule {}
