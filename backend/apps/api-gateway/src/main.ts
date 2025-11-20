import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import * as helmet from 'helmet';
import { AppModule } from './app.module';
import { LoggerService } from '@app/logger';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Get logger instance
  const logger = app.get(LoggerService);

  // Security: Helmet middleware for HTTP headers
  app.use(helmet());

  // CORS configuration
  const origins = process.env.CORS_ALLOWED_ORIGINS?.split(',').map(o => o.trim()).filter(Boolean) || [];
  app.enableCors({
    origin: origins.length ? origins : true, // TODO: in production, do NOT use origin: true blindly
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  // Global validation pipe with strict options
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      forbidUnknownValues: true,
    }),
  );

  // Global logging interceptor
  app.useGlobalInterceptors(new LoggingInterceptor(logger));

  // Global exception filter
  app.useGlobalFilters(new AllExceptionsFilter(logger));

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  const port = process.env.API_GATEWAY_PORT || 3000;
  await app.listen(port);

  logger.log(`API Gateway is running on http://localhost:${port}/api`, {
    service: 'api-gateway',
    port,
  });
}

bootstrap();

// TODO: Integrate OpenTelemetry SDK for distributed tracing
// TODO: Export Prometheus /metrics endpoint behind auth or internal network
