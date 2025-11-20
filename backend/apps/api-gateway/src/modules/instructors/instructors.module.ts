import { Module } from '@nestjs/common';
import {
  InstructorsController,
  AdminPayoutsController,
} from './instructors.controller';
import { InstructorsService } from './instructors.service';
import { MessagingModule } from '@app/messaging';

@Module({
  imports: [MessagingModule],
  controllers: [InstructorsController, AdminPayoutsController],
  providers: [InstructorsService],
})
export class InstructorsModule {}
