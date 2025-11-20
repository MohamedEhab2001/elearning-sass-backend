import {
  Controller,
  Get,
  Patch,
  Post,
  Body,
  UseGuards,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { TenantService } from './tenant.service';
import { UpdateDomainConfigDto } from './dto';
import { JwtAuthGuard, CurrentUser, IJwtPayload } from '@app/common';

@Controller('tenants')
@UseGuards(JwtAuthGuard)
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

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
}
