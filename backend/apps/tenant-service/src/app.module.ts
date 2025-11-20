import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { LoggerModule } from '@app/logger';
import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';
import { Domain, DomainSchema } from './schemas/domain.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/elearning'),
    MongooseModule.forFeature([{ name: Domain.name, schema: DomainSchema }]),
    ClientsModule.register([
      {
        name: 'EMAIL_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.EMAIL_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.EMAIL_SERVICE_PORT || '3004', 10),
        },
      },
    ]),
    LoggerModule,
  ],
  controllers: [TenantController],
  providers: [TenantService],
})
export class AppModule {}
