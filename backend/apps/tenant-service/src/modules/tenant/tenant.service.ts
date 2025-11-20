import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { randomBytes } from 'crypto';
import { Tenant, TenantDocument } from '../../schemas/tenant.schema';
import { CreateTenantDto, UpdateDomainConfigDto, ListDomainsQueryDto } from './dto';

// Reserved subdomains that cannot be used by tenants
const RESERVED_SUBDOMAINS = [
  'www',
  'admin',
  'api',
  'app',
  'mail',
  'email',
  'ftp',
  'smtp',
  'pop',
  'imap',
  'webmail',
  'localhost',
  'staging',
  'dev',
  'test',
];

@Injectable()
export class TenantService {
  private readonly platformMainDomain: string;

  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
  ) {
    // TODO: Move to config service
    this.platformMainDomain = process.env.PLATFORM_MAIN_DOMAIN || 'yourdomain.com';
  }

  async create(createTenantDto: CreateTenantDto): Promise<Tenant> {
    // Check if slug already exists
    const existingTenant = await this.tenantModel.findOne({ slug: createTenantDto.slug });
    if (existingTenant) {
      throw new ConflictException('Tenant with this slug already exists');
    }

    const tenant = new this.tenantModel({
      ...createTenantDto,
      domainStatus: 'inactive',
    });

    return tenant.save();
  }

  async findById(tenantId: string): Promise<Tenant> {
    const tenant = await this.tenantModel.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return tenant;
  }

  async findByOwnerInstructorId(ownerInstructorId: string): Promise<Tenant | null> {
    return this.tenantModel.findOne({ ownerInstructorId });
  }

  async updateDomainConfig(
    tenantId: string,
    updateDomainConfigDto: UpdateDomainConfigDto,
  ): Promise<Tenant> {
    const tenant = await this.findById(tenantId);

    const { subdomain, customDomain } = updateDomainConfigDto;

    // Validate at least one field is provided
    if (!subdomain && !customDomain) {
      throw new BadRequestException('At least one of subdomain or customDomain must be provided');
    }

    // Validate subdomain
    if (subdomain !== undefined) {
      // Check if subdomain is reserved
      if (RESERVED_SUBDOMAINS.includes(subdomain.toLowerCase())) {
        throw new BadRequestException(`Subdomain "${subdomain}" is reserved and cannot be used`);
      }

      // Check uniqueness
      if (subdomain !== tenant.subdomain) {
        const existingSubdomain = await this.tenantModel.findOne({
          subdomain,
          _id: { $ne: tenantId },
        });
        if (existingSubdomain) {
          throw new ConflictException('Subdomain is already taken');
        }
      }

      tenant.subdomain = subdomain;
    }

    // Validate custom domain
    if (customDomain !== undefined) {
      // Prevent using the main platform domain
      if (customDomain.toLowerCase().endsWith(this.platformMainDomain)) {
        throw new BadRequestException(
          `Custom domain cannot be a subdomain of ${this.platformMainDomain}. Use the subdomain field instead.`,
        );
      }

      // Check uniqueness
      if (customDomain !== tenant.customDomain) {
        const existingCustomDomain = await this.tenantModel.findOne({
          customDomain,
          _id: { $ne: tenantId },
        });
        if (existingCustomDomain) {
          throw new ConflictException('Custom domain is already taken');
        }
      }

      // If custom domain is changed, reset verification
      if (customDomain !== tenant.customDomain) {
        tenant.customDomain = customDomain;
        tenant.domainStatus = 'pending';
        tenant.domainVerificationToken = this.generateVerificationToken();
        tenant.domainVerifiedAt = undefined;
      }
    }

    return tenant.save();
  }

  async regenerateDomainVerificationToken(tenantId: string): Promise<Tenant> {
    const tenant = await this.findById(tenantId);

    if (!tenant.customDomain) {
      throw new BadRequestException('No custom domain configured for this tenant');
    }

    tenant.domainVerificationToken = this.generateVerificationToken();
    tenant.domainStatus = 'pending';
    tenant.domainVerifiedAt = undefined;

    return tenant.save();
  }

  async verifyTenantDomain(tenantId: string): Promise<Tenant> {
    const tenant = await this.findById(tenantId);

    if (!tenant.customDomain) {
      throw new BadRequestException('No custom domain configured for this tenant');
    }

    // TODO: Implement automatic DNS TXT verification in the future
    // For now, this is manually called by admin after verifying DNS

    tenant.domainStatus = 'verified';
    tenant.domainVerifiedAt = new Date();

    return tenant.save();
  }

  async blockTenantDomain(tenantId: string): Promise<Tenant> {
    const tenant = await this.findById(tenantId);

    tenant.domainStatus = 'blocked';

    return tenant.save();
  }

  async findTenantByHost(host: string): Promise<Tenant | null> {
    // Normalize host (lowercase, strip port)
    const normalizedHost = host.toLowerCase().split(':')[0];

    // Check if host ends with main platform domain (subdomain case)
    if (normalizedHost.endsWith(`.${this.platformMainDomain}`)) {
      // Extract subdomain part
      const subdomain = normalizedHost.replace(`.${this.platformMainDomain}`, '');

      // Find tenant by subdomain
      const tenant = await this.tenantModel.findOne({ subdomain });
      return tenant;
    }

    // Otherwise, try to find by custom domain
    const tenant = await this.tenantModel.findOne({ customDomain: normalizedHost });
    return tenant;
  }

  async listDomainsForAdmin(query: ListDomainsQueryDto) {
    const { status, page = 1, limit = 10 } = query;

    const filter: any = {};
    if (status) {
      filter.domainStatus = status;
    }

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.tenantModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.tenantModel.countDocuments(filter),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  private generateVerificationToken(): string {
    return randomBytes(32).toString('hex');
  }
}
