import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { InstructorService } from './instructor.service';
import { INSTRUCTOR_PATTERNS } from '@app/messaging';

/**
 * Instructor Microservice Controller
 * Handles all instructor profile operations via message patterns
 * Communicates with api-gateway through TCP transport
 */
@Controller()
export class InstructorController {
  constructor(private readonly instructorService: InstructorService) {}

  @MessagePattern(INSTRUCTOR_PATTERNS.CREATE)
  async create(@Payload() createInstructorDto: any) {
    return this.instructorService.create(createInstructorDto);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.FIND_BY_USER_AND_TENANT)
  async findByUserAndTenant(
    @Payload() payload: { userId: string; tenantId: string },
  ) {
    return this.instructorService.findByUserAndTenant(
      payload.userId,
      payload.tenantId,
    );
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.FIND_BY_USER)
  async findByUser(@Payload() userId: string) {
    return this.instructorService.findByUserId(userId);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.FIND_BY_TENANT)
  async findByTenant(@Payload() tenantId: string) {
    return this.instructorService.findByTenantId(tenantId);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.UPDATE)
  async update(@Payload() payload: { id: string; updateInstructorDto: any }) {
    return this.instructorService.update(payload.id, payload.updateInstructorDto);
  }

  @MessagePattern(INSTRUCTOR_PATTERNS.DELETE)
  async delete(@Payload() id: string) {
    return this.instructorService.delete(id);
  }
}
