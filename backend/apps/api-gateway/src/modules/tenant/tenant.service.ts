import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICES, TENANT_PATTERNS } from '@app/messaging';
import { UpdateDomainConfigDto } from './dto';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TenantService {
  constructor(
    @Inject(SERVICES.TENANT_SERVICE) private readonly tenantClient: ClientProxy,
  ) {}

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
