import { Module } from '@nestjs/common';
import { MessagingModule } from '@app/messaging';
import { PublicController } from './public.controller';
import { PublicService } from './public.service';

@Module({
  imports: [MessagingModule],
  controllers: [PublicController],
  providers: [PublicService],
  exports: [PublicService],
})
export class PublicModule {}
