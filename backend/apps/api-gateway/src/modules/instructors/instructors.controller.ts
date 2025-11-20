import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { InstructorsService } from './instructors.service';
import {
  JwtAuthGuard,
  CurrentUser,
  CreatePayoutRequestDto,
  UpdatePayoutRequestDto,
  GetTransactionsQueryDto,
  GetPayoutRequestsQueryDto,
} from '@app/common';

@Controller('instructors')
export class InstructorsController {
  constructor(private readonly instructorsService: InstructorsService) {}

  /**
   * Get current instructor's balance
   * Requires instructor role
   */
  @UseGuards(JwtAuthGuard)
  @Get('me/balance')
  async getMyBalance(@CurrentUser() user: any) {
    // TODO: Add role check to ensure user is instructor
    return this.instructorsService.getInstructorBalance(
      user.sub,
      user.tenantId,
    );
  }

  /**
   * Get current instructor's transactions
   * Requires instructor role
   */
  @UseGuards(JwtAuthGuard)
  @Get('me/transactions')
  async getMyTransactions(
    @CurrentUser() user: any,
    @Query() query: GetTransactionsQueryDto,
  ) {
    // TODO: Add role check to ensure user is instructor
    return this.instructorsService.getInstructorTransactions(
      user.sub,
      user.tenantId,
      query,
    );
  }

  /**
   * Create payout request
   * Requires instructor role
   */
  @UseGuards(JwtAuthGuard)
  @Post('me/payout-requests')
  async createPayoutRequest(
    @CurrentUser() user: any,
    @Body() createPayoutDto: CreatePayoutRequestDto,
  ) {
    // TODO: Add role check to ensure user is instructor
    return this.instructorsService.createPayoutRequest(
      user.sub,
      user.tenantId,
      createPayoutDto,
    );
  }

  /**
   * Get current instructor's payout requests
   * Requires instructor role
   */
  @UseGuards(JwtAuthGuard)
  @Get('me/payout-requests')
  async getMyPayoutRequests(
    @CurrentUser() user: any,
    @Query() query: GetPayoutRequestsQueryDto,
  ) {
    // TODO: Add role check to ensure user is instructor
    return this.instructorsService.getInstructorPayoutRequests(
      user.sub,
      user.tenantId,
      query,
    );
  }
}

/**
 * Admin-only controller for managing payouts
 * TODO: Implement proper admin role checking
 */
@Controller('admin')
export class AdminPayoutsController {
  constructor(private readonly instructorsService: InstructorsService) {}

  /**
   * Get all payout requests (admin only)
   * TODO: Add admin role guard
   */
  @UseGuards(JwtAuthGuard)
  @Get('payout-requests')
  async getAllPayoutRequests(@Query() query: GetPayoutRequestsQueryDto) {
    // TODO: Add admin role check
    return this.instructorsService.getAllPayoutRequests(query);
  }

  /**
   * Update payout request status (admin only)
   * TODO: Add admin role guard
   */
  @UseGuards(JwtAuthGuard)
  @Patch('payout-requests/:id')
  async updatePayoutRequestStatus(
    @Param('id') id: string,
    @Body() updatePayoutDto: UpdatePayoutRequestDto,
  ) {
    // TODO: Add admin role check
    return this.instructorsService.updatePayoutRequestStatus(
      id,
      updatePayoutDto,
    );
  }
}
