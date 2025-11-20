import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  UseGuards,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { TenantService } from './tenant.service';
import {
  CreateTenantDto,
  UpdateTenantDto,
  JwtAuthGuard,
  CurrentUser,
  IJwtPayload,
} from '@app/common';
import { UpdateDomainConfigDto } from './dto';

/**
 * Tenant Controller - REST API for tenant management
 *
 * Endpoints:
 * - POST /tenants - Create new tenant (academy)
 * - GET /tenants/me - Get tenants for current user
 * - GET /tenants/me/domain-config - Get domain configuration for current user's tenant
 * - PATCH /tenants/me/domain-config - Update domain configuration
 * - POST /tenants/me/domain-config/regenerate-token - Regenerate domain verification token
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

  @UseGuards(JwtAuthGuard)
  @Get('me/domain-config')
  async getDomainConfig(@CurrentUser() user: IJwtPayload) {
    // TODO: Add proper role check to ensure user is instructor/tenant owner
    // For now, we assume the user ID is the instructor ID
    const tenant = await this.tenantService.getTenantByOwnerInstructorId(user.sub);

    if (!tenant) {
      throw new NotFoundException('No tenant found for current instructor');
    }

    return {
      tenantId: tenant._id || tenant.id,
      subdomain: tenant.subdomain,
      customDomain: tenant.customDomain,
      domainStatus: tenant.domainStatus,
      domainVerificationToken: tenant.domainVerificationToken,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me/domain-config')
  async updateDomainConfig(
    @CurrentUser() user: IJwtPayload,
    @Body() updateDomainConfigDto: UpdateDomainConfigDto,
  ) {
    // TODO: Add robust ownership check
    const tenant = await this.tenantService.getTenantByOwnerInstructorId(user.sub);

    if (!tenant) {
      throw new NotFoundException('No tenant found for current instructor');
    }

    const tenantId = tenant._id || tenant.id;
    const updatedTenant = await this.tenantService.updateDomainConfig(
      tenantId,
      updateDomainConfigDto,
    );

    return {
      tenantId: updatedTenant._id || updatedTenant.id,
      subdomain: updatedTenant.subdomain,
      customDomain: updatedTenant.customDomain,
      domainStatus: updatedTenant.domainStatus,
      domainVerificationToken: updatedTenant.domainVerificationToken,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post('me/domain-config/regenerate-token')
  async regenerateToken(@CurrentUser() user: IJwtPayload) {
    // TODO: Add robust ownership check
    const tenant = await this.tenantService.getTenantByOwnerInstructorId(user.sub);

    if (!tenant) {
      throw new NotFoundException('No tenant found for current instructor');
    }

    const tenantId = tenant._id || tenant.id;
    const updatedTenant = await this.tenantService.regenerateDomainVerificationToken(tenantId);

    return {
      tenantId: updatedTenant._id || updatedTenant.id,
      subdomain: updatedTenant.subdomain,
      customDomain: updatedTenant.customDomain,
      domainStatus: updatedTenant.domainStatus,
      domainVerificationToken: updatedTenant.domainVerificationToken,
    };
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
