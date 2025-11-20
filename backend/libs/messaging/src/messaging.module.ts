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
        name: SERVICES.EMAIL_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.emailService.host,
            port: configService.emailService.port,
          },
        }),
        inject: [AppConfigService],
      },
      // Future microservices will be registered here
      // Example:
      // {
      //   name: SERVICES.INSTRUCTOR_SERVICE,
      //   imports: [AppConfigModule],
      //   useFactory: (configService: AppConfigService) => ({
      //     transport: Transport.TCP,
      //     options: {
      //       host: configService.instructorService.host,
      //       port: configService.instructorService.port,
      //     },
      //   }),
      //   inject: [AppConfigService],
      // },
    ]),
  ],
  exports: [ClientsModule],
})
export class MessagingModule {}
