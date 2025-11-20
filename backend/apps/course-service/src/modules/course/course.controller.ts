import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CourseService } from './course.service';
import { COURSE_PATTERNS } from '@app/messaging';
import { CourseStatus } from '../../schemas/course.schema';

@Controller()
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @MessagePattern(COURSE_PATTERNS.ADMIN_GET_COURSES)
  async adminGetCourses(@Payload() query: any) {
    return this.courseService.getCourses(query);
  }

  @MessagePattern(COURSE_PATTERNS.ADMIN_UPDATE_COURSE_STATUS)
  async adminUpdateCourseStatus(
    @Payload() data: { courseId: string; status: CourseStatus },
  ) {
    return this.courseService.updateCourseStatus(data.courseId, data.status);
  }

  @MessagePattern(COURSE_PATTERNS.ADMIN_GET_COURSES_COUNT)
  async adminGetCoursesCount() {
    return this.courseService.getCoursesCount();
  }
}
