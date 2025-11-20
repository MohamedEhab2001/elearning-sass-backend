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
import { PAYMENT_PATTERNS, SERVICES } from '@app/messaging';
import { GetPayoutRequestsQueryDto } from '../dto/query-params.dto';
import { UpdatePayoutRequestDto } from '../dto/payout-request.dto';

@Controller('admin/payout-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminPayoutRequestsController {
  constructor(
    @Inject(SERVICES.PAYMENT_SERVICE) private readonly paymentClient: ClientProxy,
  ) {}

  @Get()
  async getPayoutRequests(@Query() query: GetPayoutRequestsQueryDto) {
    // TODO: Add sorting options (by date, amount)
    // TODO: Add filtering by instructor or tenant

    return firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_GET_PAYOUT_REQUESTS, query),
    );
  }

  @Patch(':payoutRequestId')
  async updatePayoutRequest(
    @Param('payoutRequestId') payoutRequestId: string,
    @Body() dto: UpdatePayoutRequestDto,
  ) {
    // TODO: Add audit logging for all status changes
    // TODO: Send notification to instructor about status change
    // TODO: Validate business rules (e.g., can't reject already paid request)

    return firstValueFrom(
      this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_UPDATE_PAYOUT_REQUEST, {
        payoutRequestId,
        ...dto,
      }),
    );
  }
}
