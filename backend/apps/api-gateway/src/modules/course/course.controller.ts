import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CourseService } from './course.service';
import {
  CreateCourseDto,
  UpdateCourseDto,
  CreateSectionDto,
  UpdateSectionDto,
  CreateLessonDto,
  UpdateLessonDto,
  JwtAuthGuard,
  CurrentUser,
  IJwtPayload,
} from '@app/common';

/**
 * Course Controller - REST API for course management
 *
 * Endpoints for:
 * - Course CRUD operations
 * - Section CRUD operations
 * - Lesson CRUD operations
 */
@Controller()
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  // ==================== Course Endpoints ====================

  @UseGuards(JwtAuthGuard)
  @Post('tenants/:tenantId/courses')
  async createCourse(
    @Param('tenantId') tenantId: string,
    @Body() createCourseDto: CreateCourseDto,
    @CurrentUser() user: IJwtPayload,
  ) {
    // Set tenantId from URL and instructorId from current user
    createCourseDto.tenantId = tenantId;
    createCourseDto.instructorId = user.sub;
    return this.courseService.createCourse(createCourseDto);
  }

  @Get('tenants/:tenantId/courses')
  async getCoursesByTenant(
    @Param('tenantId') tenantId: string,
    @Query('instructorId') instructorId?: string,
    @Query('status') status?: string,
  ) {
    const filters: any = {};
    if (instructorId) filters.instructorId = instructorId;
    if (status) filters.status = status;

    return this.courseService.findCoursesByTenant(tenantId, filters);
  }

  @Get('courses/:courseId')
  async getCourseById(@Param('courseId') courseId: string) {
    return this.courseService.findCourseById(courseId);
  }

  @Get('tenants/:tenantId/courses/slug/:slug')
  async getCourseBySlug(
    @Param('tenantId') tenantId: string,
    @Param('slug') slug: string,
  ) {
    return this.courseService.findCourseBySlug(tenantId, slug);
  }

  @UseGuards(JwtAuthGuard)
  @Get('instructors/me/courses')
  async getMyCourses(@CurrentUser() user: IJwtPayload) {
    return this.courseService.findCoursesByInstructor(user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Put('courses/:courseId')
  async updateCourse(
    @Param('courseId') courseId: string,
    @Body() updateCourseDto: UpdateCourseDto,
  ) {
    return this.courseService.updateCourse(courseId, updateCourseDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('courses/:courseId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCourse(@Param('courseId') courseId: string) {
    return this.courseService.deleteCourse(courseId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('courses/:courseId/publish')
  async publishCourse(@Param('courseId') courseId: string) {
    return this.courseService.publishCourse(courseId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('courses/:courseId/archive')
  async archiveCourse(@Param('courseId') courseId: string) {
    return this.courseService.archiveCourse(courseId);
  }

  // ==================== Section Endpoints ====================

  @UseGuards(JwtAuthGuard)
  @Post('courses/:courseId/sections')
  async createSection(
    @Param('courseId') courseId: string,
    @Body() createSectionDto: CreateSectionDto,
  ) {
    createSectionDto.courseId = courseId;
    return this.courseService.createSection(createSectionDto);
  }

  @Get('courses/:courseId/sections')
  async getSectionsByCourse(@Param('courseId') courseId: string) {
    return this.courseService.findSectionsByCourse(courseId);
  }

  @Get('sections/:sectionId')
  async getSectionById(@Param('sectionId') sectionId: string) {
    return this.courseService.findSectionById(sectionId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('sections/:sectionId')
  async updateSection(
    @Param('sectionId') sectionId: string,
    @Body() updateSectionDto: UpdateSectionDto,
  ) {
    return this.courseService.updateSection(sectionId, updateSectionDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('sections/:sectionId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteSection(@Param('sectionId') sectionId: string) {
    return this.courseService.deleteSection(sectionId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('courses/:courseId/sections/reorder')
  async reorderSections(
    @Body() updates: Array<{ id: string; order: number }>,
  ) {
    return this.courseService.reorderSections(updates);
  }

  // ==================== Lesson Endpoints ====================

  @UseGuards(JwtAuthGuard)
  @Post('courses/:courseId/lessons')
  async createLesson(
    @Param('courseId') courseId: string,
    @Body() createLessonDto: CreateLessonDto,
  ) {
    createLessonDto.courseId = courseId;
    return this.courseService.createLesson(createLessonDto);
  }

  @Get('courses/:courseId/lessons')
  async getLessonsByCourse(
    @Param('courseId') courseId: string,
    @Query('sectionId') sectionId?: string,
  ) {
    return this.courseService.findLessonsByCourse(courseId, sectionId);
  }

  @Get('sections/:sectionId/lessons')
  async getLessonsBySection(@Param('sectionId') sectionId: string) {
    return this.courseService.findLessonsBySection(sectionId);
  }

  @Get('lessons/:lessonId')
  async getLessonById(@Param('lessonId') lessonId: string) {
    return this.courseService.findLessonById(lessonId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('lessons/:lessonId')
  async updateLesson(
    @Param('lessonId') lessonId: string,
    @Body() updateLessonDto: UpdateLessonDto,
  ) {
    return this.courseService.updateLesson(lessonId, updateLessonDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('lessons/:lessonId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteLesson(@Param('lessonId') lessonId: string) {
    return this.courseService.deleteLesson(lessonId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('courses/:courseId/lessons/reorder')
  async reorderLessons(
    @Body() updates: Array<{ id: string; order: number }>,
  ) {
    return this.courseService.reorderLessons(updates);
  }

  @Get('courses/:courseId/lessons/preview')
  async getPreviewLessons(@Param('courseId') courseId: string) {
    return this.courseService.getPreviewLessons(courseId);
  }
}
