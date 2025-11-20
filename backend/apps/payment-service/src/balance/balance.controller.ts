import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { BalanceService } from './balance.service';

@Controller()
export class BalanceController {
  constructor(private readonly balanceService: BalanceService) {}

  @MessagePattern({ cmd: 'payment.get_instructor_balance' })
  async getInstructorBalance(
    @Payload() data: { instructorId: string; tenantId: string },
  ) {
    return this.balanceService.getOrCreateBalance(
      data.instructorId,
      data.tenantId,
    );
  }
}
