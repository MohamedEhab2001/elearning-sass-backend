import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BalanceService } from './balance.service';
import { BalanceController } from './balance.controller';
import {
  InstructorBalance,
  InstructorBalanceSchema,
} from '../schemas/instructor-balance.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: InstructorBalance.name, schema: InstructorBalanceSchema },
    ]),
  ],
  controllers: [BalanceController],
  providers: [BalanceService],
  exports: [BalanceService],
})
export class BalanceModule {}
