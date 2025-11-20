import { Controller, Get, Query, NotFoundException } from '@nestjs/common';
import { PublicService } from './public.service';
import { TenantByHostQueryDto } from './dto';
import { Public } from '@app/common';

@Controller('public')
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Public()
  @Get('tenant-by-host')
  async getTenantByHost(@Query() query: TenantByHostQueryDto) {
    const tenant = await this.publicService.findTenantByHost(query.host);

    if (!tenant) {
      throw new NotFoundException('Tenant not found for the specified host');
    }

    return {
      tenantId: tenant._id || tenant.id,
      slug: tenant.slug,
      name: tenant.name,
      subdomain: tenant.subdomain,
      customDomain: tenant.customDomain,
      domainStatus: tenant.domainStatus,
      theme: tenant.theme,
    };
  }
}
