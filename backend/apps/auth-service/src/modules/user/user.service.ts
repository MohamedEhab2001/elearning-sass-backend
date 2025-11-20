import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from '../../schemas/user.schema';
import { RegisterDto, UserRole } from '@app/common';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async create(registerDto: RegisterDto): Promise<UserDocument> {
    const existingUser = await this.userModel.findOne({ email: registerDto.email });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    const user = new this.userModel({
      email: registerDto.email,
      passwordHash,
      role: registerDto.role || UserRole.STUDENT,
      name: registerDto.name,
      isEmailVerified: false,
    });

    return user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id);
  }

  async validatePassword(user: UserDocument, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }

  async markEmailAsVerified(userId: string): Promise<UserDocument> {
    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { isEmailVerified: true },
      { new: true },
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updatePassword(userId: string, newPassword: string): Promise<UserDocument> {
    const passwordHash = await bcrypt.hash(newPassword, 10);

    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { passwordHash },
      { new: true },
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  // Admin methods
  async getInstructors(query: { page?: number; limit?: number; status?: string }) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const filter: any = { role: UserRole.INSTRUCTOR };
    if (query.status) {
      filter.status = query.status;
    }

    const [items, total] = await Promise.all([
      this.userModel
        .find(filter)
        .select('-passwordHash')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),
      this.userModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async updateInstructorStatus(instructorId: string, status: string): Promise<UserDocument> {
    const user = await this.userModel.findById(instructorId);

    if (!user) {
      throw new NotFoundException('Instructor not found');
    }

    if (user.role !== UserRole.INSTRUCTOR) {
      throw new ConflictException('User is not an instructor');
    }

    // Store status in a custom field (for now, we'll use a generic field approach)
    // TODO: Add a 'status' field to the User schema for better type safety
    const updatedUser = await this.userModel.findByIdAndUpdate(
      instructorId,
      { $set: { instructorStatus: status } },
      { new: true },
    );

    return updatedUser!;
  }

  async getInstructorsCount(): Promise<number> {
    return this.userModel.countDocuments({ role: UserRole.INSTRUCTOR });
  }

  async getStudentsCount(): Promise<number> {
    return this.userModel.countDocuments({ role: UserRole.STUDENT });
  }
}
