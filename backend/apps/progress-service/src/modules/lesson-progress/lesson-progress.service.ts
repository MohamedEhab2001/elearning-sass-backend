import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LessonProgress, LessonProgressDocument } from '../../schemas/lesson-progress.schema';
import { Enrollment, EnrollmentDocument } from '../../schemas/enrollment.schema';
import { LessonStatus } from '../../common/types/lesson-status.enum';
import { UpdateLessonProgressDto } from '../../common/dto';
import { EnrollmentService } from '../enrollment/enrollment.service';

@Injectable()
export class LessonProgressService {
  private readonly logger = new Logger(LessonProgressService.name);

  constructor(
    @InjectModel(LessonProgress.name)
    private readonly lessonProgressModel: Model<LessonProgressDocument>,
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
    private readonly enrollmentService: EnrollmentService,
  ) {}

  /**
   * Update lesson progress for a student
   * TODO: Implement more detailed lesson analytics (time spent, quiz scores) later
   */
  async updateLessonProgress(dto: UpdateLessonProgressDto): Promise<{
    lessonProgress: LessonProgress;
    enrollment: Enrollment;
  }> {
    const { tenantId, courseId, studentId, lessonId, status, secondsWatched } = dto;

    // Find or create enrollment
    let enrollment = await this.enrollmentModel.findOne({
      tenantId,
      courseId,
      studentId,
    });

    if (!enrollment) {
      // Auto-create enrollment if it doesn't exist
      // TODO: In production, you may want to require explicit enrollment first
      this.logger.warn(
        `Creating enrollment for student ${studentId} in course ${courseId} automatically`,
      );
      enrollment = await this.enrollmentService.enrollStudent({
        tenantId,
        courseId,
        studentId,
      }) as EnrollmentDocument;
    }

    // Find or create lesson progress
    let lessonProgress = await this.lessonProgressModel.findOne({
      tenantId,
      enrollmentId: enrollment._id.toString(),
      lessonId,
    });

    const wasCompleted = lessonProgress?.status === LessonStatus.COMPLETED;
    const isNowCompleted = status === LessonStatus.COMPLETED;

    if (!lessonProgress) {
      // Create new lesson progress
      lessonProgress = new this.lessonProgressModel({
        tenantId,
        enrollmentId: enrollment._id.toString(),
        courseId,
        lessonId,
        studentId,
        status,
        secondsWatched: secondsWatched || 0,
        lastVisitedAt: new Date(),
        completedAt: isNowCompleted ? new Date() : undefined,
      });
    } else {
      // Update existing lesson progress
      lessonProgress.status = status;
      lessonProgress.lastVisitedAt = new Date();

      if (secondsWatched !== undefined) {
        lessonProgress.secondsWatched = secondsWatched;
      }

      if (isNowCompleted && !lessonProgress.completedAt) {
        lessonProgress.completedAt = new Date();
      }
    }

    await lessonProgress.save();

    // Update enrollment's last lesson
    await this.enrollmentService.updateLastLesson(
      enrollment._id.toString(),
      lessonId,
    );

    // If lesson was just completed, update enrollment progress
    if (isNowCompleted && !wasCompleted) {
      const completedCount = await this.getCompletedLessonsCount(
        enrollment._id.toString(),
      );

      enrollment = await this.enrollmentService.updateEnrollmentProgress(
        enrollment._id.toString(),
        completedCount,
      ) as EnrollmentDocument;

      this.logger.log(
        `Lesson ${lessonId} completed. Total completed: ${completedCount}/${enrollment.totalLessonsCount}`,
      );
    }

    return {
      lessonProgress,
      enrollment,
    };
  }

  /**
   * Get all lesson progress for an enrollment
   */
  async getLessonProgressByEnrollment(
    enrollmentId: string,
  ): Promise<LessonProgress[]> {
    const lessonProgress = await this.lessonProgressModel
      .find({ enrollmentId })
      .sort({ lastVisitedAt: -1 })
      .exec();

    return lessonProgress;
  }

  /**
   * Get completed lessons count for an enrollment
   */
  private async getCompletedLessonsCount(enrollmentId: string): Promise<number> {
    const count = await this.lessonProgressModel.countDocuments({
      enrollmentId,
      status: LessonStatus.COMPLETED,
    });

    return count;
  }

  /**
   * Get lesson progress for a specific lesson
   */
  async getLessonProgress(
    tenantId: string,
    enrollmentId: string,
    lessonId: string,
  ): Promise<LessonProgress | null> {
    const lessonProgress = await this.lessonProgressModel.findOne({
      tenantId,
      enrollmentId,
      lessonId,
    });

    return lessonProgress;
  }
}
