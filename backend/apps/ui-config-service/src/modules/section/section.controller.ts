import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SectionService } from './section.service';
import { UI_CONFIG_PATTERNS } from '@app/messaging';

@Controller()
export class SectionController {
  constructor(private readonly sectionService: SectionService) {}

  @MessagePattern(UI_CONFIG_PATTERNS.LIST_SECTIONS)
  async listSections(@Payload() pageId: string) {
    return this.sectionService.findByPageId(pageId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.GET_SECTION)
  async getSection(@Payload() sectionId: string) {
    return this.sectionService.findById(sectionId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.CREATE_SECTION)
  async createSection(@Payload() sectionData: any) {
    return this.sectionService.create(sectionData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.UPDATE_SECTION)
  async updateSection(@Payload() data: { sectionId: string; sectionData: any }) {
    return this.sectionService.update(data.sectionId, data.sectionData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.DELETE_SECTION)
  async deleteSection(@Payload() sectionId: string) {
    return this.sectionService.delete(sectionId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.REORDER_SECTIONS)
  async reorderSections(@Payload() data: { pageId: string; sectionOrders: { sectionId: string; order: number }[] }) {
    return this.sectionService.reorder(data.pageId, data.sectionOrders);
  }
}
