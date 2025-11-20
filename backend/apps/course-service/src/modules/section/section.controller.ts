import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SectionService } from './section.service';
import { SECTION_PATTERNS } from '@app/messaging';

/**
 * Section Microservice Controller
 * Handles course section operations via message patterns
 */
@Controller()
export class SectionController {
  constructor(private readonly sectionService: SectionService) {}

  @MessagePattern(SECTION_PATTERNS.CREATE)
  async create(@Payload() createSectionDto: any) {
    return this.sectionService.create(createSectionDto);
  }

  @MessagePattern(SECTION_PATTERNS.FIND_BY_COURSE)
  async findByCourse(@Payload() courseId: string) {
    return this.sectionService.findByCourse(courseId);
  }

  @MessagePattern(SECTION_PATTERNS.FIND_BY_ID)
  async findById(@Payload() id: string) {
    return this.sectionService.findById(id);
  }

  @MessagePattern(SECTION_PATTERNS.UPDATE)
  async update(@Payload() payload: { id: string; updateSectionDto: any }) {
    return this.sectionService.update(payload.id, payload.updateSectionDto);
  }

  @MessagePattern(SECTION_PATTERNS.DELETE)
  async delete(@Payload() id: string) {
    return this.sectionService.delete(id);
  }

  @MessagePattern(SECTION_PATTERNS.REORDER)
  async reorder(@Payload() updates: Array<{ id: string; order: number }>) {
    return this.sectionService.reorder(updates);
  }
}
