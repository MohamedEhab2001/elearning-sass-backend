import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TenantService } from './tenant.service';
import { INSTRUCTOR_PATTERNS } from '@app/messaging';
import { TenantStatus } from '../../schemas/tenant.schema';

@Controller()
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @MessagePattern(INSTRUCTOR_PATTERNS.ADMIN_GET_TENANTS)
  async adminGetTenants(@Payload() query: any) {
    return this.tenantService.getTenants(query);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.ADMIN_UPDATE_TENANT_STATUS)
  async adminUpdateTenantStatus(
    @Payload() data: { tenantId: string; status: TenantStatus },
  ) {
    return this.tenantService.updateTenantStatus(data.tenantId, data.status);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.ADMIN_GET_TENANTS_COUNT)
  async adminGetTenantsCount() {
    return this.tenantService.getTenantsCount();
  }
}
