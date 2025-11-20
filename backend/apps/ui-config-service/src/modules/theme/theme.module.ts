import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ThemeController } from './theme.controller';
import { ThemeService } from './theme.service';
import { TenantTheme, TenantThemeSchema } from '../../schemas/tenant-theme.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TenantTheme.name, schema: TenantThemeSchema },
    ]),
  ],
  controllers: [ThemeController],
  providers: [ThemeService],
  exports: [ThemeService],
})
export class ThemeModule {}
