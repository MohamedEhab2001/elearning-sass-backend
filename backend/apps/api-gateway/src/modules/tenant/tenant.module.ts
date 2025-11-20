import { Module } from '@nestjs/common';
import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';
import { MessagingModule } from '@app/messaging';

@Module({
  imports: [MessagingModule],
  controllers: [TenantController],
  providers: [TenantService],
})
export class TenantModule {}
