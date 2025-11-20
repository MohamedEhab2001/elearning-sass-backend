import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TenantService } from './tenant.service';
import { CreateTenantDto, UpdateDomainConfigDto, FindByHostDto, ListDomainsQueryDto } from './dto';
import { TENANT_PATTERNS } from '@app/messaging';

@Controller()
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @MessagePattern(TENANT_PATTERNS.CREATE)
  async create(@Payload() createTenantDto: CreateTenantDto) {
    return this.tenantService.create(createTenantDto);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_ID)
  async findById(@Payload() tenantId: string) {
    return this.tenantService.findById(tenantId);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_OWNER_INSTRUCTOR_ID)
  async findByOwnerInstructorId(@Payload() ownerInstructorId: string) {
    return this.tenantService.findByOwnerInstructorId(ownerInstructorId);
  }

  @MessagePattern(TENANT_PATTERNS.UPDATE_DOMAIN_CONFIG)
  async updateDomainConfig(
    @Payload() payload: { tenantId: string; updateDomainConfigDto: UpdateDomainConfigDto },
  ) {
    return this.tenantService.updateDomainConfig(payload.tenantId, payload.updateDomainConfigDto);
  }

  @MessagePattern(TENANT_PATTERNS.REGENERATE_DOMAIN_VERIFICATION_TOKEN)
  async regenerateDomainVerificationToken(@Payload() tenantId: string) {
    return this.tenantService.regenerateDomainVerificationToken(tenantId);
  }

  @MessagePattern(TENANT_PATTERNS.VERIFY_DOMAIN)
  async verifyDomain(@Payload() tenantId: string) {
    return this.tenantService.verifyTenantDomain(tenantId);
  }

  @MessagePattern(TENANT_PATTERNS.BLOCK_DOMAIN)
  async blockDomain(@Payload() tenantId: string) {
    return this.tenantService.blockTenantDomain(tenantId);
  }

  @MessagePattern(TENANT_PATTERNS.FIND_BY_HOST)
  async findByHost(@Payload() findByHostDto: FindByHostDto) {
    return this.tenantService.findTenantByHost(findByHostDto.host);
  }

  @MessagePattern(TENANT_PATTERNS.LIST_DOMAINS_FOR_ADMIN)
  async listDomainsForAdmin(@Payload() query: ListDomainsQueryDto) {
    return this.tenantService.listDomainsForAdmin(query);
  }
}
