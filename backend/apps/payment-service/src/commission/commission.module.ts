import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CommissionService } from './commission.service';
import {
  CommissionTier,
  CommissionTierSchema,
} from '../schemas/commission-tier.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CommissionTier.name, schema: CommissionTierSchema },
    ]),
  ],
  providers: [CommissionService],
  exports: [CommissionService],
})
export class CommissionModule {}
