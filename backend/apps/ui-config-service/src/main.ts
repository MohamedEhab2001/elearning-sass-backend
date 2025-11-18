import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.UI_CONFIG_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.UI_CONFIG_SERVICE_PORT || '3005', 10),
    },
  });

  await app.listen();
  console.log(`UI Config Service is running on port ${process.env.UI_CONFIG_SERVICE_PORT || 3005}`);
}

bootstrap();
