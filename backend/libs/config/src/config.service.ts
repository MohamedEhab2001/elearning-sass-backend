import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { IJwtConfig, IDatabaseConfig, IMicroserviceConfig, IAppConfig } from './interfaces/config.interface';

@Injectable()
export class AppConfigService {
  constructor(private configService: NestConfigService) {}

  get jwt(): IJwtConfig {
    return {
      accessTokenSecret: this.configService.get<string>('JWT_ACCESS_TOKEN_SECRET', 'default-access-secret'),
      accessTokenExpiresIn: this.configService.get<string>('JWT_ACCESS_TOKEN_EXPIRES_IN', '15m'),
      refreshTokenSecret: this.configService.get<string>('JWT_REFRESH_TOKEN_SECRET', 'default-refresh-secret'),
      refreshTokenExpiresIn: this.configService.get<string>('JWT_REFRESH_TOKEN_EXPIRES_IN', '7d'),
    };
  }

  get database(): IDatabaseConfig {
    return {
      uri: this.configService.get<string>('MONGO_URI', 'mongodb://localhost:27017/elearning-saas'),
    };
  }

  get authService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('AUTH_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('AUTH_SERVICE_PORT', 3001),
    };
  }

  get instructorService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('INSTRUCTOR_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('INSTRUCTOR_SERVICE_PORT', 3002),
    };
  }

  get courseService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('COURSE_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('COURSE_SERVICE_PORT', 3003),
    };
  }

  get paymentService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('PAYMENT_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('PAYMENT_SERVICE_PORT', 3004),
    };
  }

  get emailService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('EMAIL_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('EMAIL_SERVICE_PORT', 3007),
    };
  }

  get tenantService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('TENANT_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('TENANT_SERVICE_PORT', 3006),
    };
  }

  get uiConfigService(): IMicroserviceConfig {
    return {
      host: this.configService.get<string>('UI_CONFIG_SERVICE_HOST', 'localhost'),
      port: this.configService.get<number>('UI_CONFIG_SERVICE_PORT', 3007),
    };
  }

  get app(): IAppConfig {
    return {
      port: this.configService.get<number>('API_GATEWAY_PORT', 3000),
      nodeEnv: this.configService.get<string>('NODE_ENV', 'development'),
    };
  }

  get(key: string): string | undefined {
    return this.configService.get<string>(key);
  }
}
