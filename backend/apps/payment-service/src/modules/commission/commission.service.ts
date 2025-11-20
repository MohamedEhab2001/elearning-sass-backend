import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CommissionTier, CommissionTierDocument } from '../../schemas/commission-tier.schema';

@Injectable()
export class CommissionService {
  constructor(
    @InjectModel(CommissionTier.name) private commissionTierModel: Model<CommissionTierDocument>,
  ) {}

  async getCommissionTiers() {
    return this.commissionTierModel.find().sort({ minMonthlySales: 1 }).lean();
  }

  async createCommissionTier(data: {
    tenantId?: string;
    minMonthlySales: number;
    maxMonthlySales?: number;
    commissionRate: number;
    isDefault: boolean;
  }): Promise<CommissionTierDocument> {
    const tier = new this.commissionTierModel(data);
    return tier.save();
  }

  async updateCommissionTier(
    tierId: string,
    data: {
      minMonthlySales?: number;
      maxMonthlySales?: number;
      commissionRate?: number;
      isDefault?: boolean;
    },
  ): Promise<CommissionTierDocument> {
    const tier = await this.commissionTierModel.findByIdAndUpdate(
      tierId,
      { $set: data },
      { new: true },
    );

    if (!tier) {
      throw new NotFoundException('Commission tier not found');
    }

    return tier;
  }

  async deleteCommissionTier(tierId: string): Promise<void> {
    const result = await this.commissionTierModel.findByIdAndDelete(tierId);

    if (!result) {
      throw new NotFoundException('Commission tier not found');
    }
  }
}
