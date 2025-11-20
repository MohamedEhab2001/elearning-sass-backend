import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  InstructorBalance,
  InstructorBalanceDocument,
} from '../schemas/instructor-balance.schema';

@Injectable()
export class BalanceService {
  private readonly logger = new Logger(BalanceService.name);

  constructor(
    @InjectModel(InstructorBalance.name)
    private instructorBalanceModel: Model<InstructorBalanceDocument>,
  ) {}

  /**
   * Get or create instructor balance
   */
  async getOrCreateBalance(
    instructorId: string,
    tenantId: string,
    currency: string = 'EGP',
  ): Promise<InstructorBalance> {
    let balance = await this.instructorBalanceModel
      .findOne({ instructorId, tenantId })
      .exec();

    if (!balance) {
      balance = await this.instructorBalanceModel.create({
        instructorId,
        tenantId,
        availableAmount: 0,
        pendingAmount: 0,
        currency,
      });
      this.logger.log(`Created balance for instructor ${instructorId}`);
    }

    return balance;
  }

  /**
   * Get instructor balance
   */
  async getBalance(
    instructorId: string,
    tenantId: string,
  ): Promise<InstructorBalance> {
    const balance = await this.instructorBalanceModel
      .findOne({ instructorId, tenantId })
      .exec();

    if (!balance) {
      throw new NotFoundException(
        `Balance not found for instructor ${instructorId}`,
      );
    }

    return balance;
  }

  /**
   * Add to instructor balance
   * TODO: Implement delayed availability (funds go to pending first)
   */
  async addToBalance(
    instructorId: string,
    tenantId: string,
    amount: number,
    currency: string = 'EGP',
  ): Promise<InstructorBalance> {
    const balance = await this.getOrCreateBalance(
      instructorId,
      tenantId,
      currency,
    );

    // For now, add directly to available amount
    // TODO: Add to pending first, then move to available after X days
    balance.availableAmount += amount;
    await balance.save();

    this.logger.log(
      `Added ${amount} ${currency} to instructor ${instructorId} balance`,
    );

    return balance;
  }

  /**
   * Deduct from available balance (for payouts)
   */
  async deductFromBalance(
    instructorId: string,
    tenantId: string,
    amount: number,
  ): Promise<InstructorBalance> {
    const balance = await this.getBalance(instructorId, tenantId);

    if (balance.availableAmount < amount) {
      throw new Error('Insufficient balance');
    }

    balance.availableAmount -= amount;
    await balance.save();

    this.logger.log(
      `Deducted ${amount} ${balance.currency} from instructor ${instructorId} balance`,
    );

    return balance;
  }

  /**
   * Move amount from pending to available
   * TODO: Implement this for delayed fund availability
   */
  async movePendingToAvailable(
    instructorId: string,
    tenantId: string,
    amount: number,
  ): Promise<InstructorBalance> {
    const balance = await this.getBalance(instructorId, tenantId);

    if (balance.pendingAmount < amount) {
      throw new Error('Insufficient pending balance');
    }

    balance.pendingAmount -= amount;
    balance.availableAmount += amount;
    await balance.save();

    this.logger.log(
      `Moved ${amount} ${balance.currency} from pending to available for instructor ${instructorId}`,
    );

    return balance;
  }
}
