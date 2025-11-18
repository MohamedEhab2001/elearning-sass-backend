import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';

// TODO: Implement UI config service functionality
// This service will handle:
// - Server-driven UI configuration
// - Theme customization per instructor/academy
// - Branding (colors, logos, fonts)
// - Layout preferences
// - Feature flags per academy

@Module({
  imports: [AppConfigModule],
})
export class AppModule {}
