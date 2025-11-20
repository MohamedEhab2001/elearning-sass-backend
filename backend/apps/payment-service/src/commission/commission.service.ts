import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  CommissionTier,
  CommissionTierDocument,
} from '../schemas/commission-tier.schema';

@Injectable()
export class CommissionService {
  constructor(
    @InjectModel(CommissionTier.name)
    private commissionTierModel: Model<CommissionTierDocument>,
  ) {}

  /**
   * Calculate commission rate for a given tenant and monthly sales amount
   * TODO: Implement more sophisticated logic with actual monthly sales tracking
   */
  async calculateCommissionRate(
    tenantId: string,
    monthlySalesAmount: number = 0,
  ): Promise<number> {
    // Try to find tenant-specific tiers first
    const tenantTiers = await this.commissionTierModel
      .find({ tenantId })
      .sort({ minMonthlySales: 1 })
      .exec();

    if (tenantTiers.length > 0) {
      const applicableTier = this.findApplicableTier(
        tenantTiers,
        monthlySalesAmount,
      );
      if (applicableTier) {
        return applicableTier.commissionRate;
      }
    }

    // Fall back to global tiers (tenantId is null)
    const globalTiers = await this.commissionTierModel
      .find({ tenantId: { $exists: false } })
      .sort({ minMonthlySales: 1 })
      .exec();

    if (globalTiers.length > 0) {
      const applicableTier = this.findApplicableTier(
        globalTiers,
        monthlySalesAmount,
      );
      if (applicableTier) {
        return applicableTier.commissionRate;
      }
    }

    // Fall back to default tier
    const defaultTier = await this.commissionTierModel
      .findOne({ isDefault: true })
      .exec();

    if (defaultTier) {
      return defaultTier.commissionRate;
    }

    // Final fallback - 15% default commission
    return 0.15;
  }

  /**
   * Calculate commission breakdown for a transaction
   */
  async calculateCommission(
    tenantId: string,
    grossAmount: number,
    monthlySalesAmount: number = 0,
  ): Promise<{
    commissionRate: number;
    commissionAmount: number;
    netAmount: number;
  }> {
    const commissionRate = await this.calculateCommissionRate(
      tenantId,
      monthlySalesAmount,
    );

    const commissionAmount = grossAmount * commissionRate;
    const netAmount = grossAmount - commissionAmount;

    return {
      commissionRate,
      commissionAmount,
      netAmount,
    };
  }

  /**
   * Find the applicable tier based on monthly sales amount
   */
  private findApplicableTier(
    tiers: CommissionTier[],
    monthlySalesAmount: number,
  ): CommissionTier | null {
    for (const tier of tiers) {
      const minMatch = monthlySalesAmount >= tier.minMonthlySales;
      const maxMatch =
        !tier.maxMonthlySales || monthlySalesAmount <= tier.maxMonthlySales;

      if (minMatch && maxMatch) {
        return tier;
      }
    }

    return null;
  }

  /**
   * Seed default commission tiers
   * TODO: This should be called during service initialization or via admin panel
   */
  async seedDefaultTiers(): Promise<void> {
    const existingDefault = await this.commissionTierModel
      .findOne({ isDefault: true })
      .exec();

    if (!existingDefault) {
      await this.commissionTierModel.create({
        minMonthlySales: 0,
        commissionRate: 0.15, // 15% default
        isDefault: true,
      });
    }

    // Create example tiered commission structure
    const existingTiers = await this.commissionTierModel
      .countDocuments({ isDefault: false })
      .exec();

    if (existingTiers === 0) {
      await this.commissionTierModel.insertMany([
        {
          minMonthlySales: 0,
          maxMonthlySales: 10000,
          commissionRate: 0.15, // 15% for sales 0-10k
          isDefault: false,
        },
        {
          minMonthlySales: 10001,
          maxMonthlySales: 50000,
          commissionRate: 0.12, // 12% for sales 10k-50k
          isDefault: false,
        },
        {
          minMonthlySales: 50001,
          commissionRate: 0.10, // 10% for sales > 50k
          isDefault: false,
        },
      ]);
    }
  }
}
