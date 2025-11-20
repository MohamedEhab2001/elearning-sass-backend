import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { InstructorAnalyticsService } from './instructor-analytics.service';
import { JwtAuthGuard, CurrentUser, IJwtPayload } from '@app/common';

@Controller('instructors/me')
@UseGuards(JwtAuthGuard)
export class InstructorAnalyticsController {
  constructor(
    private readonly instructorAnalyticsService: InstructorAnalyticsService,
  ) {}

  /**
   * Get all students' progress for a course (instructor view)
   * GET /instructors/me/courses/:courseId/students?tenantId=xxx
   * TODO: Add pagination & filtering for large course enrollments
   */
  @Get('courses/:courseId/students')
  async getCourseStudentsProgress(
    @Param('courseId') courseId: string,
    @Query('tenantId') tenantId: string,
    @CurrentUser() user: IJwtPayload,
  ) {
    return this.instructorAnalyticsService.getCourseStudentsProgress(
      tenantId,
      user.sub,
      courseId,
    );
  }
}
