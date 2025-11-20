import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoggerService } from '@app/logger';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const { method, url, body, headers } = request;
    const correlationId = request['correlationId'];
    const userId = request.user?.id;
    const tenantId = request.user?.tenantId;

    const startTime = Date.now();

    return next.handle().pipe(
      tap({
        next: (data) => {
          const statusCode = response.statusCode;
          const durationMs = Date.now() - startTime;

          this.logger.logWithContext('info', 'HTTP request completed', {
            service: 'api-gateway',
            method,
            url,
            statusCode,
            durationMs,
            correlationId,
            userId,
            tenantId,
          });
        },
        error: (error) => {
          const statusCode = error.status || 500;
          const durationMs = Date.now() - startTime;

          this.logger.logWithContext('error', 'HTTP request failed', {
            service: 'api-gateway',
            method,
            url,
            statusCode,
            durationMs,
            correlationId,
            userId,
            tenantId,
            error: error.message,
          });
        },
      }),
    );
  }
}

// TODO: Forward correlationId to downstream microservices via message metadata
// TODO: Add performance monitoring thresholds (warn if > 1s, error if > 5s)
