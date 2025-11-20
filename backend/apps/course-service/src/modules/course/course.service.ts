import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument, CourseStatus } from '../../schemas/course.schema';

@Injectable()
export class CourseService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
  ) {}

  /**
   * Create a new course
   * Validates slug uniqueness within the tenant
   */
  async create(createCourseDto: any): Promise<Course> {
    // Check if slug already exists for this tenant
    const existingCourse = await this.courseModel.findOne({
      tenantId: createCourseDto.tenantId,
      slug: createCourseDto.slug,
    });

    if (existingCourse) {
      throw new ConflictException(
        `Course with slug "${createCourseDto.slug}" already exists in this tenant`
      );
    }

    const course = new this.courseModel(createCourseDto);
    return course.save();
  }

  /**
   * Find all courses for a tenant
   * Optionally filter by instructor and status
   */
  async findByTenant(
    tenantId: string,
    filters?: { instructorId?: string; status?: string },
  ): Promise<Course[]> {
    const query: any = { tenantId };

    if (filters?.instructorId) {
      query.instructorId = filters.instructorId;
    }

    if (filters?.status) {
      query.status = filters.status;
    }

    return this.courseModel.find(query).exec();
  }

  /**
   * Find a course by ID
   */
  async findById(id: string): Promise<Course> {
    const course = await this.courseModel.findById(id).exec();

    if (!course) {
      throw new NotFoundException(`Course with ID "${id}" not found`);
    }

    return course;
  }

  /**
   * Find a course by tenant and slug
   */
  async findBySlug(tenantId: string, slug: string): Promise<Course> {
    const course = await this.courseModel
      .findOne({ tenantId, slug })
      .exec();

    if (!course) {
      throw new NotFoundException(
        `Course with slug "${slug}" not found in this tenant`
      );
    }

    return course;
  }

  /**
   * Find all courses by instructor
   */
  async findByInstructor(instructorId: string): Promise<Course[]> {
    return this.courseModel.find({ instructorId }).exec();
  }

  /**
   * Update course
   */
  async update(id: string, updateCourseDto: any): Promise<Course> {
    // If updating slug, check uniqueness within tenant
    if (updateCourseDto.slug) {
      const course = await this.courseModel.findById(id);
      if (course) {
        const existingCourse = await this.courseModel.findOne({
          tenantId: course.tenantId,
          slug: updateCourseDto.slug,
          _id: { $ne: id },
        });

        if (existingCourse) {
          throw new ConflictException(
            `Course with slug "${updateCourseDto.slug}" already exists in this tenant`
          );
        }
      }
    }

    const updatedCourse = await this.courseModel
      .findByIdAndUpdate(id, updateCourseDto, { new: true })
      .exec();

    if (!updatedCourse) {
      throw new NotFoundException(`Course with ID "${id}" not found`);
    }

    return updatedCourse;
  }

  /**
   * Delete course
   */
  async delete(id: string): Promise<void> {
    const result = await this.courseModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Course with ID "${id}" not found`);
    }
  }

  /**
   * Publish a course (change status to published)
   */
  async publish(id: string): Promise<Course> {
    return this.update(id, { status: CourseStatus.PUBLISHED });
  }

  /**
   * Archive a course
   */
  async archive(id: string): Promise<Course> {
    return this.update(id, { status: 'archived' });
  }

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
