import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Enrollment, EnrollmentDocument } from '../../schemas/enrollment.schema';
import { EnrollmentStatus } from '../../common/types/enrollment-status.enum';
import { CourseClientService } from '../integration/course-client.service';
import {
  EnrollStudentDto,
  GetStudentEnrollmentsDto,
  GetStudentCourseProgressDto,
  GetCourseStudentsProgressDto,
} from '../../common/dto';

@Injectable()
export class EnrollmentService {
  private readonly logger = new Logger(EnrollmentService.name);

  constructor(
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
    private readonly courseClientService: CourseClientService,
  ) {}

  /**
   * Enroll a student in a course
   * TODO: Trigger enrollment automatically from payment-service when a course_purchase transaction is completed
   */
  async enrollStudent(dto: EnrollStudentDto): Promise<Enrollment> {
    const { tenantId, courseId, studentId } = dto;

    // Check if enrollment already exists
    const existingEnrollment = await this.enrollmentModel.findOne({
      tenantId,
      courseId,
      studentId,
      status: EnrollmentStatus.ACTIVE,
    });

    if (existingEnrollment) {
      this.logger.log(
        `Student ${studentId} is already enrolled in course ${courseId}`,
      );
      return existingEnrollment;
    }

    // Get course outline to determine total lessons count
    const courseOutline = await this.courseClientService.getCourseOutline(courseId);

    // Create new enrollment
    const enrollment = new this.enrollmentModel({
      tenantId,
      courseId,
      studentId,
      status: EnrollmentStatus.ACTIVE,
      enrolledAt: new Date(),
      progressPercent: 0,
      totalLessonsCount: courseOutline.totalLessonsCount,
      completedLessonsCount: 0,
      metadata: {},
    });

    const savedEnrollment = await enrollment.save();
    this.logger.log(
      `Student ${studentId} enrolled in course ${courseId} with ${courseOutline.totalLessonsCount} lessons`,
    );

    return savedEnrollment;
  }

  /**
   * Get all enrollments for a student
   */
  async getStudentEnrollments(dto: GetStudentEnrollmentsDto): Promise<Enrollment[]> {
    const { studentId, tenantId } = dto;

    const filter: any = { studentId };
    if (tenantId) {
      filter.tenantId = tenantId;
    }

    const enrollments = await this.enrollmentModel
      .find(filter)
      .sort({ enrolledAt: -1 })
      .exec();

    this.logger.log(`Found ${enrollments.length} enrollments for student ${studentId}`);
    return enrollments;
  }

  /**
   * Get student's progress for a specific course
   */
  async getStudentCourseProgress(
    dto: GetStudentCourseProgressDto,
  ): Promise<Enrollment> {
    const { tenantId, studentId, courseId } = dto;

    const enrollment = await this.enrollmentModel.findOne({
      tenantId,
      studentId,
      courseId,
    });

    if (!enrollment) {
      throw new NotFoundException(
        `Enrollment not found for student ${studentId} in course ${courseId}`,
      );
    }

    return enrollment;
  }

  /**
   * Get all students' progress for a course (instructor view)
   */
  async getCourseStudentsProgress(
    dto: GetCourseStudentsProgressDto,
  ): Promise<Enrollment[]> {
    const { tenantId, instructorId, courseId } = dto;

    // Validate that the course belongs to this instructor
    const isValid = await this.courseClientService.validateInstructorCourse(
      courseId,
      instructorId,
      tenantId,
    );

    if (!isValid) {
      throw new BadRequestException(
        `Course ${courseId} does not belong to instructor ${instructorId}`,
      );
    }

    const enrollments = await this.enrollmentModel
      .find({
        tenantId,
        courseId,
      })
      .sort({ enrolledAt: -1 })
      .exec();

    this.logger.log(
      `Found ${enrollments.length} enrollments for course ${courseId}`,
    );
    return enrollments;
  }

  /**
   * Update enrollment progress statistics
   * Called internally by lesson-progress service
   */
  async updateEnrollmentProgress(
    enrollmentId: string,
    completedLessonsCount: number,
  ): Promise<Enrollment> {
    const enrollment = await this.enrollmentModel.findById(enrollmentId);

    if (!enrollment) {
      throw new NotFoundException(`Enrollment ${enrollmentId} not found`);
    }

    enrollment.completedLessonsCount = completedLessonsCount;

    // Calculate progress percentage
    if (enrollment.totalLessonsCount > 0) {
      enrollment.progressPercent = Math.round(
        (completedLessonsCount / enrollment.totalLessonsCount) * 100,
      );
    }

    // Mark as completed if all lessons are done
    if (
      completedLessonsCount >= enrollment.totalLessonsCount &&
      enrollment.totalLessonsCount > 0
    ) {
      enrollment.completedAt = new Date();
    }

    const updated = await enrollment.save();
    this.logger.log(
      `Updated enrollment ${enrollmentId}: ${updated.progressPercent}% complete`,
    );

    return updated;
  }

  /**
   * Find enrollment by ID
   */
  async findById(enrollmentId: string): Promise<Enrollment> {
    const enrollment = await this.enrollmentModel.findById(enrollmentId);

    if (!enrollment) {
      throw new NotFoundException(`Enrollment ${enrollmentId} not found`);
    }

    return enrollment;
  }

  /**
   * Update last visited lesson
   */
  async updateLastLesson(
    enrollmentId: string,
    lessonId: string,
  ): Promise<Enrollment> {
    const enrollment = await this.enrollmentModel.findByIdAndUpdate(
      enrollmentId,
      { lastLessonId: lessonId },
      { new: true },
    );

    if (!enrollment) {
      throw new NotFoundException(`Enrollment ${enrollmentId} not found`);
    }

    return enrollment;
  }
}
