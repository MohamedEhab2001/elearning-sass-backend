import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { LoggerService } from '@app/logger';
import { Domain, DomainDocument } from './schemas/domain.schema';
import { CreateDomainDto, VerifyDomainDto, UpdateDomainStatusDto } from './dto/domain.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Domain.name) private domainModel: Model<DomainDocument>,
    @Inject('EMAIL_SERVICE') private emailClient: ClientProxy,
    private readonly logger: LoggerService,
  ) {}

  async createDomain(dto: CreateDomainDto) {
    try {
      // Generate verification token
      const verificationToken = `elearning-verify=${uuidv4()}`;

      // Create domain record
      const domain = new this.domainModel({
        ...dto,
        verificationToken,
        status: 'pending',
      });

      await domain.save();

      this.logger.logWithContext('info', 'Domain created', {
        service: 'tenant-service',
        domain: dto.domain,
        tenantId: dto.tenantId,
      });

      // Send verification email to instructor
      this.emailClient.emit('email_send_template', {
        to: dto.instructorId, // Assuming this is the email, or fetch from user service
        templateKey: 'domain_verification',
        templateData: {
          instructorName: dto.instructorId, // TODO: Fetch actual name from user service
          domain: dto.domain,
          verificationToken,
          status: 'pending',
        },
      });

      return {
        success: true,
        domain: domain.domain,
        verificationToken,
        status: domain.status,
      };
    } catch (error) {
      this.logger.error('Failed to create domain', error.stack, {
        service: 'tenant-service',
        domain: dto.domain,
      });

      return {
        success: false,
        error: error.message,
      };
    }
  }

  async verifyDomain(dto: VerifyDomainDto) {
    try {
      const domain = await this.domainModel.findOne({ domain: dto.domain });

      if (!domain) {
        return { success: false, error: 'Domain not found' };
      }

      if (domain.status === 'verified') {
        return { success: true, status: 'already_verified' };
      }

      // TODO: Implement actual DNS TXT record verification
      // For now, simulate verification check
      const isVerified = await this.checkDnsTxtRecord(dto.domain, domain.verificationToken);

      if (isVerified) {
        domain.status = 'verified';
        domain.verifiedAt = new Date();
        domain.lastCheckedAt = new Date();
        await domain.save();

        this.logger.logWithContext('info', 'Domain verified', {
          service: 'tenant-service',
          domain: dto.domain,
        });

        // Send verification success email
        this.emailClient.emit('email_send_template', {
          to: domain.instructorId,
          templateKey: 'domain_verification',
          templateData: {
            instructorName: domain.instructorId,
            domain: domain.domain,
            verificationToken: domain.verificationToken,
            status: 'verified',
          },
        });

        return { success: true, status: 'verified' };
      } else {
        domain.verificationAttempts += 1;
        domain.lastCheckedAt = new Date();
        await domain.save();

        return { success: false, status: 'not_verified', attempts: domain.verificationAttempts };
      }
    } catch (error) {
      this.logger.error('Failed to verify domain', error.stack, {
        service: 'tenant-service',
        domain: dto.domain,
      });

      return { success: false, error: error.message };
    }
  }

  async updateDomainStatus(dto: UpdateDomainStatusDto) {
    try {
      const domain = await this.domainModel.findOne({ domain: dto.domain });

      if (!domain) {
        return { success: false, error: 'Domain not found' };
      }

      domain.status = dto.status;
      if (dto.status === 'verified') {
        domain.verifiedAt = new Date();
      }
      if (dto.failureReason) {
        domain.failureReason = dto.failureReason;
      }

      await domain.save();

      this.logger.logWithContext('info', 'Domain status updated', {
        service: 'tenant-service',
        domain: dto.domain,
        status: dto.status,
      });

      return { success: true };
    } catch (error) {
      this.logger.error('Failed to update domain status', error.stack, {
        service: 'tenant-service',
        domain: dto.domain,
      });

      return { success: false, error: error.message };
    }
  }

  async getDomain(domain: string) {
    try {
      const domainDoc = await this.domainModel.findOne({ domain });

      if (!domainDoc) {
        return { success: false, error: 'Domain not found' };
      }

      return {
        success: true,
        domain: {
          domain: domainDoc.domain,
          status: domainDoc.status,
          verifiedAt: domainDoc.verifiedAt,
          verificationAttempts: domainDoc.verificationAttempts,
        },
      };
    } catch (error) {
      this.logger.error('Failed to get domain', error.stack, {
        service: 'tenant-service',
        domain,
      });

      return { success: false, error: error.message };
    }
  }

  // TODO: Implement actual DNS TXT record check using dns.promises.resolveTxt
  private async checkDnsTxtRecord(domain: string, expectedToken: string): Promise<boolean> {
    // Placeholder implementation
    // In production, use Node.js dns module:
    // const dns = require('dns').promises;
    // const records = await dns.resolveTxt(domain);
    // return records.some(record => record.join('').includes(expectedToken));

    this.logger.logWithContext('debug', 'DNS TXT verification check (placeholder)', {
      service: 'tenant-service',
      domain,
    });

    // For now, return false (manual verification required)
    return false;
  }
}

// TODO: Implement automated DNS TXT record verification
// TODO: Add scheduled job to periodically check pending domains
// TODO: Add domain expiry/renewal logic
// TODO: Support subdomain verification
