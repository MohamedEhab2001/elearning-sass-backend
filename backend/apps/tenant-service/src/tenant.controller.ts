import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TenantService } from './tenant.service';
import { CreateDomainDto, VerifyDomainDto, UpdateDomainStatusDto } from './dto/domain.dto';

@Controller()
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @MessagePattern('tenant_create_domain')
  async createDomain(@Payload() dto: CreateDomainDto) {
    return this.tenantService.createDomain(dto);
  }

  @MessagePattern('tenant_verify_domain')
  async verifyDomain(@Payload() dto: VerifyDomainDto) {
    return this.tenantService.verifyDomain(dto);
  }

  @MessagePattern('tenant_update_domain_status')
  async updateDomainStatus(@Payload() dto: UpdateDomainStatusDto) {
    return this.tenantService.updateDomainStatus(dto);
  }

  @MessagePattern('tenant_get_domain')
  async getDomain(@Payload() domain: string) {
    return this.tenantService.getDomain(domain);
  }

  @MessagePattern('tenant_health_check')
  async healthCheck() {
    return {
      status: 'ok',
      service: 'tenant-service',
      timestamp: new Date().toISOString(),
    };
  }
}
