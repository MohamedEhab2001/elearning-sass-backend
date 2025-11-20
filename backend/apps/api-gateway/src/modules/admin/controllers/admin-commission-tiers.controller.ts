import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@app/common';
import { PAYMENT_PATTERNS, SERVICES } from '@app/messaging';
import { CreateCommissionTierDto, UpdateCommissionTierDto } from '../dto/commission-tier.dto';

@Controller('admin/commission-tiers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminCommissionTiersController {
  constructor(
    @Inject(SERVICES.PAYMENT_SERVICE) private readonly paymentClient: ClientProxy,
  ) {}

  @Get()
  async getCommissionTiers() {
    // TODO: Add pagination if tier list becomes large
    // TODO: Add filtering by tenantId or isDefault

    return firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_GET_COMMISSION_TIERS, {}),
    );
  }

  @Post()
  async createCommissionTier(@Body() dto: CreateCommissionTierDto) {
    // TODO: Add audit logging
    // TODO: Validate that ranges don't overlap for same tenant

    return firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_CREATE_COMMISSION_TIER, dto),
    );
  }

  @Patch(':tierId')
  async updateCommissionTier(
    @Param('tierId') tierId: string,
    @Body() dto: UpdateCommissionTierDto,
  ) {
    // TODO: Add audit logging
    // TODO: Validate that updated ranges don't overlap

    return firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_UPDATE_COMMISSION_TIER, {
        tierId,
        ...dto,
      }),
    );
  }

  @Delete(':tierId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCommissionTier(@Param('tierId') tierId: string) {
    // TODO: Add audit logging
    // TODO: Prevent deletion if tier is currently in use

    await firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_DELETE_COMMISSION_TIER, { tierId }),
    );
  }
}
