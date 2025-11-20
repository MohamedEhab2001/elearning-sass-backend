import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICES, TENANT_PATTERNS } from '@app/messaging';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PublicService {
  constructor(
    @Inject(SERVICES.TENANT_SERVICE) private readonly tenantClient: ClientProxy,
  ) {}

  async findTenantByHost(host: string) {
    // TODO: Add caching layer for host → tenant mapping (e.g., Redis) to avoid DB hit on every request
    return firstValueFrom(
      this.tenantClient.send(TENANT_PATTERNS.FIND_BY_HOST, { host }),
    );
  }
}
