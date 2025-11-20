import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppConfigModule, AppConfigService } from '@app/config';
import { StudentProgressController } from './student-progress.controller';
import { StudentProgressService } from './student-progress.service';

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
  controllers: [StudentProgressController],
  providers: [StudentProgressService],
})
export class StudentProgressModule {}
