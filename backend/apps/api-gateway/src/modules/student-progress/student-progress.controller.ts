import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { StudentProgressService } from './student-progress.service';
import { JwtAuthGuard, CurrentUser, IJwtPayload, UserRole } from '@app/common';
import { EnrollInCourseDto } from './dto/enroll-in-course.dto';
import { UpdateLessonProgressDto } from './dto/update-lesson-progress.dto';

@Controller('students/me')
@UseGuards(JwtAuthGuard)
export class StudentProgressController {
  constructor(private readonly studentProgressService: StudentProgressService) {}

  /**
   * Get all enrollments for the current student
   * GET /students/me/courses?tenantId=xxx
   */
  @Get('courses')
  async getMyEnrollments(
    @CurrentUser() user: IJwtPayload,
    @Query('tenantId') tenantId?: string,
  ) {
    return this.studentProgressService.getMyEnrollments(user.sub, tenantId);
  }

  /**
   * Enroll in a course
   * POST /students/me/courses/:courseId/enroll
   * TODO: Automatically call this from payment-service on successful course_purchase transaction
   */
  @Post('courses/:courseId/enroll')
  async enrollInCourse(
    @Param('courseId') courseId: string,
    @Body() dto: EnrollInCourseDto,
    @CurrentUser() user: IJwtPayload,
  ) {
    return this.studentProgressService.enrollInCourse(
      dto.tenantId,
      courseId,
      user.sub,
    );
  }

  /**
   * Get progress for a specific course
   * GET /students/me/courses/:courseId/progress?tenantId=xxx
   */
  @Get('courses/:courseId/progress')
  async getCourseProgress(
    @Param('courseId') courseId: string,
    @Query('tenantId') tenantId: string,
    @CurrentUser() user: IJwtPayload,
  ) {
    return this.studentProgressService.getCourseProgress(
      tenantId,
      courseId,
      user.sub,
    );
  }

  /**
   * Update lesson progress (called from lesson player)
   * POST /students/me/courses/:courseId/lessons/:lessonId/progress
   */
  @Post('courses/:courseId/lessons/:lessonId/progress')
  async updateLessonProgress(
    @Param('courseId') courseId: string,
    @Param('lessonId') lessonId: string,
    @Body() dto: UpdateLessonProgressDto,
    @CurrentUser() user: IJwtPayload,
  ) {
    return this.studentProgressService.updateLessonProgress(
      dto.tenantId,
      courseId,
      lessonId,
      user.sub,
      dto.status,
      dto.secondsWatched,
    );
  }
}
