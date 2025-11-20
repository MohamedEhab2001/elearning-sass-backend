import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@app/common';
import { INSTRUCTOR_PATTERNS, SERVICES } from '@app/messaging';
import { GetTenantsQueryDto } from '../dto/query-params.dto';
import { UpdateTenantStatusDto } from '../dto/update-tenant-status.dto';

@Controller('admin/tenants')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminTenantsController {
  constructor(
    @Inject(SERVICES.INSTRUCTOR_SERVICE) private readonly instructorClient: ClientProxy,
  ) {}

  @Get()
  async getTenants(@Query() query: GetTenantsQueryDto) {
    // TODO: Add sorting options
    // TODO: Add search functionality by tenant name or slug

    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.ADMIN_GET_TENANTS, query),
    );
  }

  @Patch(':tenantId')
  async updateTenantStatus(
    @Param('tenantId') tenantId: string,
    @Body() dto: UpdateTenantStatusDto,
  ) {
    // TODO: Add audit logging for status changes
    // TODO: Consider propagating status to disable enrollments or hide courses

    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.ADMIN_UPDATE_TENANT_STATUS, {
        tenantId,
        ...dto,
      }),
    );
  }
}
