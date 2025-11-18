import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.INSTRUCTOR_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.INSTRUCTOR_SERVICE_PORT || '3002', 10),
    },
  });

  await app.listen();
  console.log(`Instructor Service is running on port ${process.env.INSTRUCTOR_SERVICE_PORT || 3002}`);
}

bootstrap();
