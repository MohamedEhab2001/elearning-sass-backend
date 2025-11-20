import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { SERVICES, UI_CONFIG_PATTERNS } from '@app/messaging';
import {
  CreateTemplateDto,
  CreatePageDto,
  UpdatePageDto,
  CreateSectionDto,
  UpdateSectionDto,
  ReorderSectionsDto,
  CreateOrUpdateThemeDto,
  UpdateThemeDto,
} from '@app/common';

@Injectable()
export class UiConfigService {
  constructor(
    @Inject(SERVICES.UI_CONFIG_SERVICE) private uiConfigClient: ClientProxy,
  ) {}

  // ========================================
  // Template Methods
  // ========================================

  async getTemplates() {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.GET_TEMPLATES, {}),
    );
  }

  async getTemplateBySlug(slug: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.GET_TEMPLATE_BY_SLUG, slug),
    );
  }

  async createTemplate(templateData: CreateTemplateDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.CREATE_TEMPLATE, templateData),
    );
  }

  // ========================================
  // Page Methods
  // ========================================

  async listPages(tenantId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.LIST_PAGES, tenantId),
    );
  }

  async getPage(pageId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.GET_PAGE, pageId),
    );
  }

  async createPage(pageData: CreatePageDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.CREATE_PAGE, pageData),
    );
  }

  async updatePage(pageId: string, pageData: UpdatePageDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.UPDATE_PAGE, { pageId, pageData }),
    );
  }

  async deletePage(pageId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.DELETE_PAGE, pageId),
    );
  }

  // ========================================
  // Section Methods
  // ========================================

  async listSections(pageId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.LIST_SECTIONS, pageId),
    );
  }

  async getSection(sectionId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.GET_SECTION, sectionId),
    );
  }

  async createSection(sectionData: CreateSectionDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.CREATE_SECTION, sectionData),
    );
  }

  async updateSection(sectionId: string, sectionData: UpdateSectionDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.UPDATE_SECTION, { sectionId, sectionData }),
    );
  }

  async deleteSection(sectionId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.DELETE_SECTION, sectionId),
    );
  }

  async reorderSections(pageId: string, reorderData: ReorderSectionsDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.REORDER_SECTIONS, {
        pageId,
        sectionOrders: reorderData.sectionOrders,
      }),
    );
  }

  // ========================================
  // Theme Methods
  // ========================================

  async getTheme(tenantId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.GET_THEME, tenantId),
    );
  }

  async createOrUpdateTheme(data: CreateOrUpdateThemeDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.CREATE_OR_UPDATE_THEME, data),
    );
  }

  async updateTheme(tenantId: string, themeData: UpdateThemeDto) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.UPDATE_THEME, { tenantId, themeData }),
    );
  }

  async deleteTheme(tenantId: string) {
    return firstValueFrom(
      this.uiConfigClient.send(UI_CONFIG_PATTERNS.DELETE_THEME, tenantId),
    );
  }
}
