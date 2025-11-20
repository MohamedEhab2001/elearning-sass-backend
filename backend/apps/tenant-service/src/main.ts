import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.TENANT_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.TENANT_SERVICE_PORT || '3006', 10),
    },
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
      forbidUnknownValues: true,
    }),
  );

  await app.listen();
  console.log(`Tenant Service is running on ${process.env.TENANT_SERVICE_HOST}:${process.env.TENANT_SERVICE_PORT}`);
}

bootstrap();
