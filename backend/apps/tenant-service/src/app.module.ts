import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppConfigModule, AppConfigService } from '@app/config';
import { LoggerModule } from '@app/logger';
import { TenantModule } from './modules/tenant/tenant.module';
import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';
import { Domain, DomainSchema } from './schemas/domain.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    MongooseModule.forFeature([{ name: Domain.name, schema: DomainSchema }]),
    ClientsModule.register([
      {
        name: 'EMAIL_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.EMAIL_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.EMAIL_SERVICE_PORT || '3005', 10),
        },
      },
    ]),
    LoggerModule,
    TenantModule,
  ],
  controllers: [TenantController],
  providers: [TenantService],
})
export class AppModule {}
