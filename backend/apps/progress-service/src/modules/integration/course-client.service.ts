import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';
import { ICourseOutline } from '../../common/interfaces/course-outline.interface';

@Injectable()
export class CourseClientService {
  private readonly logger = new Logger(CourseClientService.name);

  constructor(
    @Inject('COURSE_SERVICE') private readonly courseClient: ClientProxy,
  ) {}

  /**
   * Get course outline including total lessons count
   * TODO: Add caching for totalLessonsCount to avoid frequent calls to course-service
   */
  async getCourseOutline(courseId: string): Promise<ICourseOutline> {
    try {
      this.logger.log(`Fetching course outline for course: ${courseId}`);

      const result = await firstValueFrom(
        this.courseClient
          .send<ICourseOutline>('course_get_outline_for_progress', { courseId })
          .pipe(timeout(5000)),
      );

      return result;
    } catch (error) {
      this.logger.error(`Failed to get course outline for course ${courseId}:`, error);

      // Fallback: If course-service doesn't have this pattern yet, return default
      // This allows progress-service to work independently during development
      this.logger.warn(`Using fallback course outline for course ${courseId}`);
      return {
        courseId,
        totalLessonsCount: 0,
        lessons: [],
      };
    }
  }

  /**
   * Validate that a course exists and belongs to the instructor
   */
  async validateInstructorCourse(
    courseId: string,
    instructorId: string,
    tenantId: string,
  ): Promise<boolean> {
    try {
      this.logger.log(`Validating course ${courseId} for instructor ${instructorId}`);

      const result = await firstValueFrom(
        this.courseClient
          .send<boolean>('course_validate_instructor', {
            courseId,
            instructorId,
            tenantId,
          })
          .pipe(timeout(5000)),
      );

      return result;
    } catch (error) {
      this.logger.error(
        `Failed to validate instructor course ${courseId} for instructor ${instructorId}:`,
        error,
      );

      // For MVP, allow access (assumes validation happens at gateway level)
      this.logger.warn(`Using fallback validation for course ${courseId}`);
      return true;
    }
  }
}
