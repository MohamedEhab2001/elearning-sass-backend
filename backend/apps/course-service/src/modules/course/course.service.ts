import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument, CourseStatus } from '../../schemas/course.schema';

@Injectable()
export class CourseService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
  ) {}

  // Admin methods
  async getCourses(query: {
    page?: number;
    limit?: number;
    tenantId?: string;
    instructorId?: string;
    status?: string;
  }) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (query.tenantId) {
      filter.tenantId = query.tenantId;
    }
    if (query.instructorId) {
      filter.instructorId = query.instructorId;
    }
    if (query.status) {
      filter.status = query.status;
    }

    const [items, total] = await Promise.all([
      this.courseModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),
      this.courseModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async updateCourseStatus(courseId: string, status: CourseStatus): Promise<CourseDocument> {
    const course = await this.courseModel.findByIdAndUpdate(
      courseId,
      { status },
      { new: true },
    );

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return course;
  }

  async getCoursesCount(): Promise<number> {
    return this.courseModel.countDocuments();
  }
}
