import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TenantService } from './tenant.service';
import { TENANT_PATTERNS } from '@app/messaging';

/**
 * Tenant Microservice Controller
 * Handles all tenant-related operations via message patterns
 * Communicates with api-gateway through TCP transport
 */
@Controller()
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @MessagePattern(TENANT_PATTERNS.CREATE)
  async create(@Payload() createTenantDto: any) {
    return this.tenantService.create(createTenantDto);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_OWNER)
  async findByOwner(@Payload() ownerUserId: string) {
    return this.tenantService.findByOwnerUserId(ownerUserId);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_SLUG)
  async findBySlug(@Payload() slug: string) {
    return this.tenantService.findBySlug(slug);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_ID)
  async findById(@Payload() id: string) {
    return this.tenantService.findById(id);
  }

  @MessagePattern(TENANT_PATTERNS.UPDATE)
  async update(@Payload() payload: { id: string; updateTenantDto: any }) {
    return this.tenantService.update(payload.id, payload.updateTenantDto);
  }

  @MessagePattern(TENANT_PATTERNS.DEACTIVATE)
  async deactivate(@Payload() id: string) {
    return this.tenantService.deactivate(id);
  }
}
