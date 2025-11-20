import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { LoggerService } from '@app/logger';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const correlationId = request['correlationId'];
    const userId = request['user']?.id;
    const tenantId = request['user']?.tenantId;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error = 'Internal Server Error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        message = (exceptionResponse as any).message || message;
        error = (exceptionResponse as any).error || error;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    // Log the error with full context
    this.logger.error(
      'Unhandled exception',
      exception instanceof Error ? exception.stack : String(exception),
      {
        service: 'api-gateway',
        method: request.method,
        url: request.url,
        statusCode: status,
        correlationId,
        userId,
        tenantId,
        message,
      },
    );

    // Return normalized error response (don't leak stack traces in production)
    response.status(status).json({
      statusCode: status,
      error,
      message: process.env.NODE_ENV === 'production' && status === 500
        ? 'An unexpected error occurred'
        : message,
      timestamp: new Date().toISOString(),
      path: request.url,
      correlationId,
    });
  }
}

// TODO: Hook this filter to send errors to Sentry/Datadog for production monitoring
// TODO: Add rate limiting on error responses to prevent error flooding
