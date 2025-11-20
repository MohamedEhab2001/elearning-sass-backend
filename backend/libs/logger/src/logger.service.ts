import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import * as pino from 'pino';

@Injectable()
export class LoggerService implements NestLoggerService {
  private logger: pino.Logger;

  constructor() {
    this.logger = pino({
      level: process.env.LOG_LEVEL || 'info',
      formatters: {
        level: (label) => {
          return { level: label };
        },
      },
      transport:
        process.env.NODE_ENV !== 'production'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
                translateTime: 'SYS:standard',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
    });
  }

  log(message: string, context?: Record<string, any>) {
    this.logger.info(context || {}, message);
  }

  error(message: string, trace?: string, context?: Record<string, any>) {
    this.logger.error({ ...context, trace }, message);
  }

  warn(message: string, context?: Record<string, any>) {
    this.logger.warn(context || {}, message);
  }

  debug(message: string, context?: Record<string, any>) {
    this.logger.debug(context || {}, message);
  }

  verbose(message: string, context?: Record<string, any>) {
    this.logger.trace(context || {}, message);
  }

  // Custom method with full context support
  logWithContext(
    level: 'info' | 'error' | 'warn' | 'debug',
    message: string,
    context: {
      correlationId?: string;
      userId?: string;
      tenantId?: string;
      service?: string;
      [key: string]: any;
    },
  ) {
    this.logger[level](context, message);
  }

  // Get the underlying pino logger for advanced usage
  getPinoLogger(): pino.Logger {
    return this.logger;
  }
}

// TODO: Integrate with OpenTelemetry for distributed tracing
// TODO: Add log sampling for high-volume environments
// TODO: Configure log rotation and archival strategy
