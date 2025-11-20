import { Controller, Get, Patch, Param, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { ListDomainsQueryDto } from './dto';
import { JwtAuthGuard, Roles, RolesGuard } from '@app/common';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('domains')
  async listDomains(@Query() query: ListDomainsQueryDto) {
    const result = await this.adminService.listDomains(query);

    return {
      items: result.items.map((tenant: any) => ({
        tenantId: tenant._id || tenant.id,
        tenantName: tenant.name,
        slug: tenant.slug,
        ownerInstructorId: tenant.ownerInstructorId,
        subdomain: tenant.subdomain,
        customDomain: tenant.customDomain,
        domainStatus: tenant.domainStatus,
        domainVerificationToken: tenant.domainVerificationToken,
        domainVerifiedAt: tenant.domainVerifiedAt,
        createdAt: tenant.createdAt,
      })),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }

  @Patch('domains/:tenantId/verify')
  async verifyDomain(@Param('tenantId') tenantId: string) {
    const tenant = await this.adminService.verifyDomain(tenantId);

    return {
      tenantId: tenant._id || tenant.id,
      tenantName: tenant.name,
      customDomain: tenant.customDomain,
      domainStatus: tenant.domainStatus,
      domainVerifiedAt: tenant.domainVerifiedAt,
      message: 'Domain verified successfully',
    };
  }

  @Patch('domains/:tenantId/block')
  async blockDomain(@Param('tenantId') tenantId: string) {
    const tenant = await this.adminService.blockDomain(tenantId);

    return {
      tenantId: tenant._id || tenant.id,
      tenantName: tenant.name,
      customDomain: tenant.customDomain,
      domainStatus: tenant.domainStatus,
      message: 'Domain blocked successfully',
    };
  }
}
