import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UiConfigService } from './ui-config.service';
import {
  CreateTemplateDto,
  CreatePageDto,
  UpdatePageDto,
  CreateSectionDto,
  UpdateSectionDto,
  ReorderSectionsDto,
  CreateOrUpdateThemeDto,
  UpdateThemeDto,
  JwtAuthGuard,
  Public,
} from '@app/common';

@Controller()
export class UiConfigController {
  constructor(private readonly uiConfigService: UiConfigService) {}

  // ========================================
  // Template Routes (Public for browsing)
  // ========================================

  @Public()
  @Get('templates')
  async getTemplates() {
    return this.uiConfigService.getTemplates();
  }

  @Public()
  @Get('templates/:slug')
  async getTemplateBySlug(@Param('slug') slug: string) {
    return this.uiConfigService.getTemplateBySlug(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post('templates')
  async createTemplate(@Body() templateData: CreateTemplateDto) {
    return this.uiConfigService.createTemplate(templateData);
  }

  // ========================================
  // Page Routes
  // ========================================

  @UseGuards(JwtAuthGuard)
  @Get('tenants/:tenantId/pages')
  async listPages(@Param('tenantId') tenantId: string) {
    return this.uiConfigService.listPages(tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('tenants/:tenantId/pages')
  async createPage(
    @Param('tenantId') tenantId: string,
    @Body() pageData: CreatePageDto,
  ) {
    // Ensure tenantId from param matches the one in body
    pageData.tenantId = tenantId;
    return this.uiConfigService.createPage(pageData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('pages/:pageId')
  async getPage(@Param('pageId') pageId: string) {
    return this.uiConfigService.getPage(pageId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('pages/:pageId')
  async updatePage(
    @Param('pageId') pageId: string,
    @Body() pageData: UpdatePageDto,
  ) {
    return this.uiConfigService.updatePage(pageId, pageData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('pages/:pageId')
  @HttpCode(HttpStatus.OK)
  async deletePage(@Param('pageId') pageId: string) {
    return this.uiConfigService.deletePage(pageId);
  }

  // ========================================
  // Section Routes
  // ========================================

  @UseGuards(JwtAuthGuard)
  @Get('pages/:pageId/sections')
  async listSections(@Param('pageId') pageId: string) {
    return this.uiConfigService.listSections(pageId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('pages/:pageId/sections')
  async createSection(
    @Param('pageId') pageId: string,
    @Body() sectionData: CreateSectionDto,
  ) {
    // Ensure pageId from param matches the one in body
    sectionData.pageId = pageId;
    return this.uiConfigService.createSection(sectionData);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('sections/:sectionId')
  async updateSection(
    @Param('sectionId') sectionId: string,
    @Body() sectionData: UpdateSectionDto,
  ) {
    return this.uiConfigService.updateSection(sectionId, sectionData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('sections/:sectionId')
  @HttpCode(HttpStatus.OK)
  async deleteSection(@Param('sectionId') sectionId: string) {
    return this.uiConfigService.deleteSection(sectionId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('pages/:pageId/sections/reorder')
  @HttpCode(HttpStatus.OK)
  async reorderSections(
    @Param('pageId') pageId: string,
    @Body() reorderData: ReorderSectionsDto,
  ) {
    return this.uiConfigService.reorderSections(pageId, reorderData);
  }

  // ========================================
  // Theme Routes
  // ========================================

  @UseGuards(JwtAuthGuard)
  @Get('tenants/:tenantId/theme')
  async getTheme(@Param('tenantId') tenantId: string) {
    return this.uiConfigService.getTheme(tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('tenants/:tenantId/theme')
  async createOrUpdateTheme(
    @Param('tenantId') tenantId: string,
    @Body() data: CreateOrUpdateThemeDto,
  ) {
    // Ensure tenantId from param matches the one in body
    data.tenantId = tenantId;
    return this.uiConfigService.createOrUpdateTheme(data);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('tenants/:tenantId/theme')
  async updateTheme(
    @Param('tenantId') tenantId: string,
    @Body() themeData: UpdateThemeDto,
  ) {
    return this.uiConfigService.updateTheme(tenantId, themeData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('tenants/:tenantId/theme')
  @HttpCode(HttpStatus.OK)
  async deleteTheme(@Param('tenantId') tenantId: string) {
    return this.uiConfigService.deleteTheme(tenantId);
  }
}
