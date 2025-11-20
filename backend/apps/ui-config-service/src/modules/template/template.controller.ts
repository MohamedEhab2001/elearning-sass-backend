import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TemplateService } from './template.service';
import { UI_CONFIG_PATTERNS } from '@app/messaging';

@Controller()
export class TemplateController {
  constructor(private readonly templateService: TemplateService) {}

  @MessagePattern(UI_CONFIG_PATTERNS.GET_TEMPLATES)
  async getTemplates() {
    return this.templateService.findAll();
  }

  @MessagePattern(UI_CONFIG_PATTERNS.GET_TEMPLATE_BY_SLUG)
  async getTemplateBySlug(@Payload() slug: string) {
    return this.templateService.findBySlug(slug);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.CREATE_TEMPLATE)
  async createTemplate(@Payload() templateData: any) {
    return this.templateService.create(templateData);
  }
}
