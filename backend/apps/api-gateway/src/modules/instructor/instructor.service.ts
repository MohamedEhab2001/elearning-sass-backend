import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateInstructorProfileDto, UpdateInstructorProfileDto } from '@app/common';
import { SERVICES, INSTRUCTOR_PATTERNS } from '@app/messaging';

/**
 * Instructor Service in API Gateway
 * Proxies requests to the instructor-service for instructor profile operations
 */
@Injectable()
export class InstructorService {
  constructor(
    @Inject(SERVICES.INSTRUCTOR_SERVICE) private instructorClient: ClientProxy,
  ) {}

  async create(createInstructorDto: CreateInstructorProfileDto) {
    return firstValueFrom(
      this.instructorClient.send(
        INSTRUCTOR_PATTERNS.CREATE,
        createInstructorDto,
      ),
    );
  }

  async findByUserAndTenant(userId: string, tenantId: string) {
    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.FIND_BY_USER_AND_TENANT, {
        userId,
        tenantId,
      }),
    );
  }

  async findByUser(userId: string) {
    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.FIND_BY_USER, userId),
    );
  }

  async findByTenant(tenantId: string) {
    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.FIND_BY_TENANT, tenantId),
    );
  }

  async update(id: string, updateInstructorDto: UpdateInstructorProfileDto) {
    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.UPDATE, {
        id,
        updateInstructorDto,
      }),
    );
  }

  async delete(id: string) {
    return firstValueFrom(
      this.instructorClient.send(INSTRUCTOR_PATTERNS.DELETE, id),
    );
  }
}
