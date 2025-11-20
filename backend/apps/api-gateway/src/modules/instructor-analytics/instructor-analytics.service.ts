import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';

@Injectable()
export class InstructorAnalyticsService {
  constructor(
    @Inject('PROGRESS_SERVICE') private readonly progressClient: ClientProxy,
  ) {}

  async getCourseStudentsProgress(
    tenantId: string,
    instructorId: string,
    courseId: string,
  ) {
    return firstValueFrom(
      this.progressClient
        .send('progress_get_course_students_progress', {
          tenantId,
          instructorId,
          courseId,
        })
        .pipe(timeout(5000)),
    );
  }
}
