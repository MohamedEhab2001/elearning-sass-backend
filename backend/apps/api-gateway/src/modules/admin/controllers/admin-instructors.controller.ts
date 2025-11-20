import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@app/common';
import { AUTH_PATTERNS, SERVICES } from '@app/messaging';
import { GetInstructorsQueryDto } from '../dto/query-params.dto';
import { UpdateInstructorStatusDto } from '../dto/update-instructor-status.dto';

@Controller('admin/instructors')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminInstructorsController {
  constructor(
    @Inject(SERVICES.AUTH_SERVICE) private readonly authClient: ClientProxy,
  ) {}

  @Get()
  async getInstructors(@Query() query: GetInstructorsQueryDto) {
    // TODO: Add search functionality by name or email
    // TODO: Add sorting options

    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.ADMIN_GET_INSTRUCTORS, query),
    );
  }

  @Patch(':instructorId')
  async updateInstructorStatus(
    @Param('instructorId') instructorId: string,
    @Body() dto: UpdateInstructorStatusDto,
  ) {
    // TODO: Add audit logging for status changes
    // TODO: Send notification email to instructor about status change

    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.ADMIN_UPDATE_INSTRUCTOR_STATUS, {
        instructorId,
        ...dto,
      }),
    );
  }
}
