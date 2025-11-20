import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateTenantDto, UpdateTenantDto } from '@app/common';
import { SERVICES, TENANT_PATTERNS } from '@app/messaging';

/**
 * Tenant Service in API Gateway
 * Proxies requests to the instructor-service for tenant operations
 */
@Injectable()
export class TenantService {
  constructor(
    @Inject(SERVICES.INSTRUCTOR_SERVICE) private instructorClient: ClientProxy,
  ) {}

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
}
