import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { LessonService } from './lesson.service';
import { LESSON_PATTERNS } from '@app/messaging';

/**
 * Lesson Microservice Controller
 * Handles lesson operations via message patterns
 */
@Controller()
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @MessagePattern(LESSON_PATTERNS.CREATE)
  async create(@Payload() createLessonDto: any) {
    return this.lessonService.create(createLessonDto);
  }

  @MessagePattern(LESSON_PATTERNS.FIND_BY_COURSE)
  async findByCourse(
    @Payload() payload: { courseId: string; sectionId?: string },
  ) {
    return this.lessonService.findByCourse(payload.courseId, payload.sectionId);
  }

  @MessagePattern(LESSON_PATTERNS.FIND_BY_SECTION)
  async findBySection(@Payload() sectionId: string) {
    return this.lessonService.findBySection(sectionId);
  }

  @MessagePattern(LESSON_PATTERNS.FIND_BY_ID)
  async findById(@Payload() id: string) {
    return this.lessonService.findById(id);
  }

  @MessagePattern(LESSON_PATTERNS.UPDATE)
  async update(@Payload() payload: { id: string; updateLessonDto: any }) {
    return this.lessonService.update(payload.id, payload.updateLessonDto);
  }

  @MessagePattern(LESSON_PATTERNS.DELETE)
  async delete(@Payload() id: string) {
    return this.lessonService.delete(id);
  }

  @MessagePattern(LESSON_PATTERNS.REORDER)
  async reorder(@Payload() updates: Array<{ id: string; order: number }>) {
    return this.lessonService.reorder(updates);
  }

  @MessagePattern(LESSON_PATTERNS.GET_PREVIEW_LESSONS)
  async getPreviewLessons(@Payload() courseId: string) {
    return this.lessonService.getPreviewLessons(courseId);
  }
}
