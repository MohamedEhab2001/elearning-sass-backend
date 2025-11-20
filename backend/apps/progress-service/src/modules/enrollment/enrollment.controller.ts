import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { EnrollmentService } from './enrollment.service';
import {
  EnrollStudentDto,
  GetStudentEnrollmentsDto,
  GetStudentCourseProgressDto,
  GetCourseStudentsProgressDto,
} from '../../common/dto';

@Controller()
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @MessagePattern('progress_enroll_student_in_course')
  async enrollStudent(@Payload() dto: EnrollStudentDto) {
    return this.enrollmentService.enrollStudent(dto);
  }

  @MessagePattern('progress_get_student_enrollments')
  async getStudentEnrollments(@Payload() dto: GetStudentEnrollmentsDto) {
    return this.enrollmentService.getStudentEnrollments(dto);
  }

  @MessagePattern('progress_get_student_course_progress')
  async getStudentCourseProgress(@Payload() dto: GetStudentCourseProgressDto) {
    return this.enrollmentService.getStudentCourseProgress(dto);
  }

  @MessagePattern('progress_get_course_students_progress')
  async getCourseStudentsProgress(@Payload() dto: GetCourseStudentsProgressDto) {
    return this.enrollmentService.getCourseStudentsProgress(dto);
  }
}
