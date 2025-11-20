import { Module } from '@nestjs/common';
import { MessagingModule } from '@app/messaging';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [MessagingModule],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
