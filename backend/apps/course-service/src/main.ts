import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.COURSE_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.COURSE_SERVICE_PORT || '3003', 10),
    },
  });

  await app.listen();
  console.log(`Course Service is running on port ${process.env.COURSE_SERVICE_PORT || 3003}`);
}

bootstrap();
