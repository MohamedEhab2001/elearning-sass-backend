import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { TenantModule } from './modules/tenant/tenant.module';
import { InstructorModule } from './modules/instructor/instructor.module';

/**
 * Instructor Service - Handles multi-tenancy and instructor profiles
 *
 * This service manages:
 * - Tenant (Academy) creation and management
 * - Instructor profile management
 * - Multi-tenant isolation logic
 * - Branding and white-labeling configuration
 * - Admin operations for tenant management
 *
 * Multi-tenancy approach:
 * - Each tenant represents an instructor's academy instance
 * - Tenant model stores branding, domain config, and plan info
 * - InstructorProfile links users from auth-service to tenants
 * - A user can be an instructor in multiple tenants
 */
@Module({
  imports: [
    AppConfigModule,
    // MongoDB connection for instructor service
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    TenantModule,
    InstructorModule,
  ],
})
export class AppModule {}
