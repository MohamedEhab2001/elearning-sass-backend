import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateTenantDto, UpdateTenantDto } from '@app/common';
import { SERVICES, TENANT_PATTERNS } from '@app/messaging';
import { UpdateDomainConfigDto } from './dto';

/**
 * Tenant Service in API Gateway
 * Proxies requests to the tenant-service and instructor-service for tenant operations
 */
@Injectable()
export class TenantService {
  constructor(
    @Inject(SERVICES.INSTRUCTOR_SERVICE) private instructorClient: ClientProxy,
    @Inject(SERVICES.TENANT_SERVICE) private readonly tenantClient: ClientProxy,
  ) {}

  // Methods that communicate with instructor-service
  async create(createTenantDto: CreateTenantDto) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.CREATE, createTenantDto),
    );
  }

  async findByOwner(ownerUserId: string) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.FIND_BY_OWNER, ownerUserId),
    );
  }

  async findBySlug(slug: string) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.FIND_BY_SLUG, slug),
    );
  }

  async findById(id: string) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.FIND_BY_ID, id),
    );
  }

  async update(id: string, updateTenantDto: UpdateTenantDto) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.UPDATE, {
        id,
        updateTenantDto,
      }),
    );
  }

  async deactivate(id: string) {
    return firstValueFrom(
      this.instructorClient.send(TENANT_PATTERNS.DEACTIVATE, id),
    );
  }

  // Methods that communicate with tenant-service
  async getTenantByOwnerInstructorId(ownerInstructorId: string) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.FIND_BY_OWNER_INSTRUCTOR_ID, ownerInstructorId),
    );
  }

  async updateDomainConfig(tenantId: string, updateDomainConfigDto: UpdateDomainConfigDto) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.UPDATE_DOMAIN_CONFIG, {
        tenantId,
        updateDomainConfigDto,
      }),
    );
  }

  async regenerateDomainVerificationToken(tenantId: string) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.REGENERATE_DOMAIN_VERIFICATION_TOKEN, tenantId),
    );
  }
}
