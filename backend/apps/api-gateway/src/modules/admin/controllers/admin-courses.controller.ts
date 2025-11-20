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
import { COURSE_PATTERNS, SERVICES } from '@app/messaging';
import { GetCoursesQueryDto } from '../dto/query-params.dto';
import { UpdateCourseStatusDto } from '../dto/update-course-status.dto';

@Controller('admin/courses')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminCoursesController {
  constructor(
    @Inject(SERVICES.COURSE_SERVICE) private readonly courseClient: ClientProxy,
  ) {}

  @Get()
  async getCourses(@Query() query: GetCoursesQueryDto) {
    // TODO: Add search functionality by course title
    // TODO: Add sorting options

    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.ADMIN_GET_COURSES, query),
    );
  }

  @Patch(':courseId')
  async updateCourseStatus(
    @Param('courseId') courseId: string,
    @Body() dto: UpdateCourseStatusDto,
  ) {
    // TODO: Add audit logging for status changes
    // TODO: If blocked, ensure student access is restricted or hidden from catalog
    // TODO: Send notification to instructor about status change

    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.ADMIN_UPDATE_COURSE_STATUS, {
        courseId,
        ...dto,
      }),
    );
  }
}
