import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InstructorProfile, InstructorProfileDocument } from '../../schemas/instructor-profile.schema';

@Injectable()
export class InstructorService {
  constructor(
    @InjectModel(InstructorProfile.name)
    private instructorProfileModel: Model<InstructorProfileDocument>,
  ) {}

  /**
   * Create a new instructor profile
   * Links a user to a tenant, establishing them as an instructor for that academy
   */
  async create(createInstructorDto: any): Promise<InstructorProfile> {
    // Check if instructor profile already exists for this user in this tenant
    const existingProfile = await this.instructorProfileModel.findOne({
      userId: createInstructorDto.userId,
      tenantId: createInstructorDto.tenantId,
    });

    if (existingProfile) {
      throw new ConflictException(
        `Instructor profile already exists for this user in this tenant`
      );
    }

    const profile = new this.instructorProfileModel(createInstructorDto);
    return profile.save();
  }

  /**
   * Find instructor profile by userId and tenantId
   * Used when an instructor logs in and we need to get their profile for a specific academy
   */
  async findByUserAndTenant(
    userId: string,
    tenantId: string,
  ): Promise<InstructorProfile> {
    const profile = await this.instructorProfileModel
      .findOne({ userId, tenantId })
      .exec();

    if (!profile) {
      throw new NotFoundException(
        `Instructor profile not found for user in this tenant`
      );
    }

    return profile;
  }

  /**
   * Find all instructor profiles for a user across all tenants
   * Useful if a user is an instructor in multiple academies
   */
  async findByUserId(userId: string): Promise<InstructorProfile[]> {
    return this.instructorProfileModel.find({ userId }).exec();
  }

  /**
   * Find all instructors in a specific tenant
   * Useful for listing all instructors in an academy (if we support multiple instructors later)
   */
  async findByTenantId(tenantId: string): Promise<InstructorProfile[]> {
    return this.instructorProfileModel.find({ tenantId }).exec();
  }

  /**
   * Update instructor profile
   */
  async update(id: string, updateInstructorDto: any): Promise<InstructorProfile> {
    const profile = await this.instructorProfileModel
      .findByIdAndUpdate(id, updateInstructorDto, { new: true })
      .exec();

    if (!profile) {
      throw new NotFoundException(`Instructor profile with ID "${id}" not found`);
    }

    return profile;
  }

  /**
   * Delete instructor profile
   */
  async delete(id: string): Promise<void> {
    const result = await this.instructorProfileModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Instructor profile with ID "${id}" not found`);
    }
  }
}
