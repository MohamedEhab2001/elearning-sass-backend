import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tenant, TenantDocument, TenantStatus } from '../../schemas/tenant.schema';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
  ) {}

  /**
   * Create a new tenant
   * Validates slug uniqueness and creates a new academy instance for an instructor
   */
  async create(createTenantDto: any): Promise<Tenant> {
    // Check if slug already exists
    const existingTenant = await this.tenantModel.findOne({
      slug: createTenantDto.slug
    });

    if (existingTenant) {
      throw new ConflictException(`Tenant with slug "${createTenantDto.slug}" already exists`);
    }

    const tenant = new this.tenantModel(createTenantDto);
    return tenant.save();
  }

  /**
   * Find all tenants for a specific owner user
   * Used when an instructor wants to see their academies
   */
  async findByOwnerUserId(ownerUserId: string): Promise<Tenant[]> {
    return this.tenantModel.find({ ownerUserId }).exec();
  }

  /**
   * Find a tenant by slug
   * Used for public tenant profile lookups (e.g., landing page)
   */
  async findBySlug(slug: string): Promise<Tenant> {
    const tenant = await this.tenantModel.findOne({ slug }).exec();

    if (!tenant) {
      throw new NotFoundException(`Tenant with slug "${slug}" not found`);
    }

    return tenant;
  }

  /**
   * Find a tenant by ID
   */
  async findById(id: string): Promise<Tenant> {
    const tenant = await this.tenantModel.findById(id).exec();

    if (!tenant) {
      throw new NotFoundException(`Tenant with ID "${id}" not found`);
    }

    return tenant;
  }

  /**
   * Update tenant details
   * Used for updating branding, domain config, etc.
   */
  async update(id: string, updateTenantDto: any): Promise<Tenant> {
    // If updating slug, check uniqueness
    if (updateTenantDto.slug) {
      const existingTenant = await this.tenantModel.findOne({
        slug: updateTenantDto.slug,
        _id: { $ne: id }
      });

      if (existingTenant) {
        throw new ConflictException(`Tenant with slug "${updateTenantDto.slug}" already exists`);
      }
    }

    const tenant = await this.tenantModel
      .findByIdAndUpdate(id, updateTenantDto, { new: true })
      .exec();

    if (!tenant) {
      throw new NotFoundException(`Tenant with ID "${id}" not found`);
    }

    return tenant;
  }

  /**
   * Delete (or deactivate) a tenant
   * For now, we'll just set isActive to false
   */
  async deactivate(id: string): Promise<Tenant> {
    const tenant = await this.tenantModel
      .findByIdAndUpdate(id, { isActive: false }, { new: true })
      .exec();

    if (!tenant) {
      throw new NotFoundException(`Tenant with ID "${id}" not found`);
    }

    return tenant;
  }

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
