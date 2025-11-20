import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { TenantModule } from './modules/tenant/tenant.module';

// TODO: Future implementations:
// - Instructor profile management
// - Academy configuration per instructor
// - Instructor dashboard data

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
    TenantModule,
  ],
})
export class AppModule {}
