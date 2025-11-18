import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';

// TODO: Implement instructor service functionality
// This service will handle:
// - Instructor profile management
// - Academy configuration per instructor
// - Instructor dashboard data
// - Multi-tenancy logic for instructor isolation

@Module({
  imports: [AppConfigModule],
})
export class AppModule {}
