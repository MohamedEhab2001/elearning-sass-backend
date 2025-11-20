import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CourseService } from './course.service';
import { COURSE_PATTERNS } from '@app/messaging';

/**
 * Course Microservice Controller
 * Handles all course-related operations via message patterns
 */
@Controller()
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @MessagePattern(COURSE_PATTERNS.CREATE)
  async create(@Payload() createCourseDto: any) {
    return this.courseService.create(createCourseDto);
  }

  @MessagePattern(COURSE_PATTERNS.FIND_BY_TENANT)
  async findByTenant(@Payload() payload: { tenantId: string; filters?: any }) {
    return this.courseService.findByTenant(payload.tenantId, payload.filters);
  }

  @MessagePattern(COURSE_PATTERNS.FIND_BY_ID)
  async findById(@Payload() id: string) {
    return this.courseService.findById(id);
  }

  @MessagePattern(COURSE_PATTERNS.FIND_BY_SLUG)
  async findBySlug(@Payload() payload: { tenantId: string; slug: string }) {
    return this.courseService.findBySlug(payload.tenantId, payload.slug);
  }

  @MessagePattern(COURSE_PATTERNS.FIND_BY_INSTRUCTOR)
  async findByInstructor(@Payload() instructorId: string) {
    return this.courseService.findByInstructor(instructorId);
  }

  @MessagePattern(COURSE_PATTERNS.UPDATE)
  async update(@Payload() payload: { id: string; updateCourseDto: any }) {
    return this.courseService.update(payload.id, payload.updateCourseDto);
  }

  @MessagePattern(COURSE_PATTERNS.DELETE)
  async delete(@Payload() id: string) {
    return this.courseService.delete(id);
  }

  @MessagePattern(COURSE_PATTERNS.PUBLISH)
  async publish(@Payload() id: string) {
    return this.courseService.publish(id);
  }

  @MessagePattern(COURSE_PATTERNS.ARCHIVE)
  async archive(@Payload() id: string) {
    return this.courseService.archive(id);
  }
}
