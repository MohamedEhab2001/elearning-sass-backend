import { Module } from '@nestjs/common';
import { InstructorController } from './instructor.controller';
import { InstructorService } from './instructor.service';
import { MessagingModule } from '@app/messaging';

@Module({
  imports: [MessagingModule],
  controllers: [InstructorController],
  providers: [InstructorService],
})
export class InstructorModule {}
