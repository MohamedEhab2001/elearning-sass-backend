import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tenant, TenantDocument, TenantStatus } from '../../schemas/tenant.schema';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
  ) {}

  // Admin methods
  async getTenants(query: { page?: number; limit?: number; status?: string }) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (query.status) {
      filter.status = query.status;
    }

    const [items, total] = await Promise.all([
      this.tenantModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),
      this.tenantModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async updateTenantStatus(tenantId: string, status: TenantStatus): Promise<TenantDocument> {
    const tenant = await this.tenantModel.findByIdAndUpdate(
      tenantId,
      { status },
      { new: true },
    );

    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }

    // TODO: When tenant is suspended, consider:
    // - Disabling new enrollments
    // - Hiding courses from catalog
    // - Preventing instructor from accessing dashboard

    return tenant;
  }

  async getTenantsCount(): Promise<number> {
    return this.tenantModel.countDocuments();
  }
}
