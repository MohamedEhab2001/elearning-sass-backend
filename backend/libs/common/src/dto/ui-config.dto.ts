import { IsString, IsNotEmpty, IsOptional, IsArray, IsNumber, IsEnum, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

// ========================================
// Theme DTOs
// ========================================

export class ThemeConfigDto {
  @IsString()
  @IsNotEmpty()
  primaryColor: string;

  @IsString()
  @IsNotEmpty()
  secondaryColor: string;

  @IsString()
  @IsNotEmpty()
  accentColor: string;

  @IsString()
  @IsOptional()
  fontFamily?: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;
}

export class CreateOrUpdateThemeDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @ValidateNested()
  @Type(() => ThemeConfigDto)
  @IsNotEmpty()
  theme: ThemeConfigDto;
}

export class UpdateThemeDto {
  @IsString()
  @IsOptional()
  primaryColor?: string;

  @IsString()
  @IsOptional()
  secondaryColor?: string;

  @IsString()
  @IsOptional()
  accentColor?: string;

  @IsString()
  @IsOptional()
  fontFamily?: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;
}

// ========================================
// Template DTOs
// ========================================

export class TemplateSectionDto {
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsNumber()
  @IsNotEmpty()
  order: number;

  @IsObject()
  @IsOptional()
  defaultProps?: Record<string, any>;
}

export class TemplatePageDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  path: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplateSectionDto)
  @IsOptional()
  sections?: TemplateSectionDto[];
}

export class CreateTemplateDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsOptional()
  previewImageUrl?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplatePageDto)
  @IsOptional()
  defaultPages?: TemplatePageDto[];

  @ValidateNested()
  @Type(() => ThemeConfigDto)
  @IsNotEmpty()
  defaultTheme: ThemeConfigDto;
}

// ========================================
// Page DTOs
// ========================================

export class CreatePageDto {
  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  path: string;

  @IsEnum(['static', 'dynamic'])
  @IsOptional()
  type?: string;
}

export class UpdatePageDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  path?: string;

  @IsEnum(['static', 'dynamic'])
  @IsOptional()
  type?: string;
}

// ========================================
// Section DTOs
// ========================================

export class CreateSectionDto {
  @IsString()
  @IsNotEmpty()
  pageId: string;

  @IsString()
  @IsNotEmpty()
  tenantId: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsNumber()
  @IsNotEmpty()
  order: number;

  @IsObject()
  @IsOptional()
  props?: Record<string, any>;
}

export class UpdateSectionDto {
  @IsString()
  @IsOptional()
  type?: string;

  @IsNumber()
  @IsOptional()
  order?: number;

  @IsObject()
  @IsOptional()
  props?: Record<string, any>;
}

export class ReorderSectionDto {
  @IsString()
  @IsNotEmpty()
  sectionId: string;

  @IsNumber()
  @IsNotEmpty()
  order: number;
}

export class ReorderSectionsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReorderSectionDto)
  @IsNotEmpty()
  sectionOrders: ReorderSectionDto[];
}
