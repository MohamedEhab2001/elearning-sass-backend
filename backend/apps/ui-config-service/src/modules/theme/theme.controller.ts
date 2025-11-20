import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ThemeService } from './theme.service';
import { UI_CONFIG_PATTERNS } from '@app/messaging';

@Controller()
export class ThemeController {
  constructor(private readonly themeService: ThemeService) {}

  @MessagePattern(UI_CONFIG_PATTERNS.GET_THEME)
  async getTheme(@Payload() tenantId: string) {
    return this.themeService.getTheme(tenantId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.CREATE_OR_UPDATE_THEME)
  async createOrUpdateTheme(@Payload() data: { tenantId: string; themeData: any }) {
    return this.themeService.createOrUpdateTheme(data.tenantId, data.themeData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.UPDATE_THEME)
  async updateTheme(@Payload() data: { tenantId: string; themeData: any }) {
    return this.themeService.updateTheme(data.tenantId, data.themeData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.DELETE_THEME)
  async deleteTheme(@Payload() tenantId: string) {
    return this.themeService.deleteTheme(tenantId);
  }
}
