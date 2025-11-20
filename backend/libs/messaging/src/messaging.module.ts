import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppConfigModule, AppConfigService } from '@app/config';
import { SERVICES } from './constants/services.constant';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: SERVICES.AUTH_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.authService.host,
            port: configService.authService.port,
          },
        }),
        inject: [AppConfigService],
      },
      {
        name: SERVICES.INSTRUCTOR_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.instructorService.host,
            port: configService.instructorService.port,
          },
        }),
        inject: [AppConfigService],
      },
      {
        name: SERVICES.COURSE_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.courseService.host,
            port: configService.courseService.port,
          },
        }),
        inject: [AppConfigService],
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class MessagingModule {}
