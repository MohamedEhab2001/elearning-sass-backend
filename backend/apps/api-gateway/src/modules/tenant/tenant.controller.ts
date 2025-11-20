import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TenantService } from './tenant.service';
import {
  CreateTenantDto,
  UpdateTenantDto,
  JwtAuthGuard,
  CurrentUser,
  IJwtPayload,
} from '@app/common';

/**
 * Tenant Controller - REST API for tenant management
 *
 * Endpoints:
 * - POST /tenants - Create new tenant (academy)
 * - GET /tenants/me - Get tenants for current user
 * - GET /tenants/slug/:slug - Get tenant by slug (public)
 * - GET /tenants/:id - Get tenant by ID
 * - PUT /tenants/:id - Update tenant
 * - DELETE /tenants/:id - Deactivate tenant
 */
@Controller('tenants')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() createTenantDto: CreateTenantDto,
    @CurrentUser() user: IJwtPayload,
  ) {
    // Set the owner to the current user
    createTenantDto.ownerUserId = user.sub;
    return this.tenantService.create(createTenantDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyTenants(@CurrentUser() user: IJwtPayload) {
    return this.tenantService.findByOwner(user.sub);
  }

  @Get('slug/:slug')
  async getBySlug(@Param('slug') slug: string) {
    return this.tenantService.findBySlug(slug);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.tenantService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTenantDto: UpdateTenantDto,
  ) {
    return this.tenantService.update(id, updateTenantDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deactivate(@Param('id') id: string) {
    return this.tenantService.deactivate(id);
  }
}
