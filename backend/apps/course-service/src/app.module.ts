import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';

// TODO: Implement course service functionality
// This service will handle:
// - Course CRUD operations
// - Course content management (lessons, modules, etc.)
// - Student enrollment
// - Course progress tracking
// - Course analytics

@Module({
  imports: [AppConfigModule],
})
export class AppModule {}
