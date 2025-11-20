import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TransactionService, GetTransactionsQuery } from './transaction.service';

@Controller()
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @MessagePattern({ cmd: 'payment.get_instructor_transactions' })
  async getInstructorTransactions(
    @Payload()
    data: {
      instructorId: string;
      tenantId: string;
      query?: GetTransactionsQuery;
    },
  ) {
    return this.transactionService.getInstructorTransactions(
      data.instructorId,
      data.tenantId,
      data.query,
    );
  }

  @MessagePattern({ cmd: 'payment.get_student_transactions' })
  async getStudentTransactions(
    @Payload()
    data: {
      studentId: string;
      tenantId: string;
      query?: GetTransactionsQuery;
    },
  ) {
    return this.transactionService.getStudentTransactions(
      data.studentId,
      data.tenantId,
      data.query,
    );
  }

  @MessagePattern({ cmd: 'payment.get_transaction_by_id' })
  async getTransactionById(
    @Payload() data: { transactionId: string; userId: string },
  ) {
    return this.transactionService.getTransactionById(
      data.transactionId,
      data.userId,
    );
  }
}
