import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PageService } from './page.service';
import { UI_CONFIG_PATTERNS } from '@app/messaging';

@Controller()
export class PageController {
  constructor(private readonly pageService: PageService) {}

  @MessagePattern(UI_CONFIG_PATTERNS.LIST_PAGES)
  async listPages(@Payload() tenantId: string) {
    return this.pageService.findByTenantId(tenantId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.GET_PAGE)
  async getPage(@Payload() pageId: string) {
    return this.pageService.findById(pageId);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.CREATE_PAGE)
  async createPage(@Payload() pageData: any) {
    return this.pageService.create(pageData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.UPDATE_PAGE)
  async updatePage(@Payload() data: { pageId: string; pageData: any }) {
    return this.pageService.update(data.pageId, data.pageData);
  }

  @MessagePattern(UI_CONFIG_PATTERNS.DELETE_PAGE)
  async deletePage(@Payload() pageId: string) {
    return this.pageService.delete(pageId);
  }
}
