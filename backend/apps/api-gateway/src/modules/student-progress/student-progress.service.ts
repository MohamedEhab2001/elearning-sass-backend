import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';

@Injectable()
export class StudentProgressService {
  constructor(
    @Inject('PROGRESS_SERVICE') private readonly progressClient: ClientProxy,
  ) {}

  async getMyEnrollments(studentId: string, tenantId?: string) {
    return firstValueFrom(
      this.progressClient
        .send('progress_get_student_enrollments', { studentId, tenantId })
        .pipe(timeout(5000)),
    );
  }

  async enrollInCourse(tenantId: string, courseId: string, studentId: string) {
    return firstValueFrom(
      this.progressClient
        .send('progress_enroll_student_in_course', { tenantId, courseId, studentId })
        .pipe(timeout(5000)),
    );
  }

  async getCourseProgress(tenantId: string, courseId: string, studentId: string) {
    return firstValueFrom(
      this.progressClient
        .send('progress_get_student_course_progress', { tenantId, courseId, studentId })
        .pipe(timeout(5000)),
    );
  }

  async updateLessonProgress(
    tenantId: string,
    courseId: string,
    lessonId: string,
    studentId: string,
    status: string,
    secondsWatched?: number,
  ) {
    return firstValueFrom(
      this.progressClient
        .send('progress_update_lesson_progress', {
          tenantId,
          courseId,
          lessonId,
          studentId,
          status,
          secondsWatched,
        })
        .pipe(timeout(5000)),
    );
  }
}
