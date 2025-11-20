import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { LessonProgressService } from './lesson-progress.service';
import { UpdateLessonProgressDto } from '../../common/dto';

@Controller()
export class LessonProgressController {
  constructor(private readonly lessonProgressService: LessonProgressService) {}

  @MessagePattern('progress_update_lesson_progress')
  async updateLessonProgress(@Payload() dto: UpdateLessonProgressDto) {
    return this.lessonProgressService.updateLessonProgress(dto);
  }

  @MessagePattern('progress_get_lesson_progress_by_enrollment')
  async getLessonProgressByEnrollment(@Payload() data: { enrollmentId: string }) {
    return this.lessonProgressService.getLessonProgressByEnrollment(
      data.enrollmentId,
    );
  }
}
