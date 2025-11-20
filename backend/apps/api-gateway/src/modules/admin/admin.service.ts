import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICES, TENANT_PATTERNS } from '@app/messaging';
import { ListDomainsQueryDto } from './dto';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AdminService {
  constructor(
    @Inject(SERVICES.TENANT_SERVICE) private readonly tenantClient: ClientProxy,
  ) {}

  async listDomains(query: ListDomainsQueryDto) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.LIST_DOMAINS_FOR_ADMIN, query),
    );
  }

  async verifyDomain(tenantId: string) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.VERIFY_DOMAIN, tenantId),
    );
  }

  async blockDomain(tenantId: string) {
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.BLOCK_DOMAIN, tenantId),
    );
  }
}
