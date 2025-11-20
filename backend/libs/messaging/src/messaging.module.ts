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
        name: SERVICES.TENANT_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.tenantService.host,
            port: configService.tenantService.port,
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
      {
        name: SERVICES.PAYMENT_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.paymentService.host,
            port: configService.paymentService.port,
          },
        }),
        inject: [AppConfigService],
      },
      {
        name: SERVICES.UI_CONFIG_SERVICE,
        imports: [AppConfigModule],
        useFactory: (configService: AppConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.uiConfigService.host,
            port: configService.uiConfigService.port,
          },
        }),
        inject: [AppConfigService],
      },
      // Future microservices will be registered here
    ]),
  ],
  exports: [ClientsModule],
})
export class MessagingModule {}
