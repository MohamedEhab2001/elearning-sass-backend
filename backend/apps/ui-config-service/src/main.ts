import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.UI_CONFIG_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.UI_CONFIG_SERVICE_PORT || '3005', 10),
    },
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  await app.listen();
  console.log(`UI Config Service is running on ${process.env.UI_CONFIG_SERVICE_HOST}:${process.env.UI_CONFIG_SERVICE_PORT || 3005}`);
}

bootstrap();
