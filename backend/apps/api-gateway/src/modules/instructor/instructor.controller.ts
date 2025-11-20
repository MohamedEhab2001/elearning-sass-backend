import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { InstructorService } from './instructor.service';
import {
  CreateInstructorProfileDto,
  UpdateInstructorProfileDto,
  JwtAuthGuard,
  CurrentUser,
  IJwtPayload,
} from '@app/common';

/**
 * Instructor Controller - REST API for instructor profile management
 *
 * Endpoints:
 * - POST /instructors - Create instructor profile
 * - GET /instructors/me - Get instructor profile(s) for current user
 * - GET /instructors/tenant/:tenantId - Get all instructors in a tenant
 * - PUT /instructors/:id - Update instructor profile
 * - DELETE /instructors/:id - Delete instructor profile
 */
@Controller('instructors')
export class InstructorController {
  constructor(private readonly instructorService: InstructorService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() createInstructorDto: CreateInstructorProfileDto,
    @CurrentUser() user: IJwtPayload,
  ) {
    // Set the userId to the current user
    createInstructorDto.userId = user.sub;
    return this.instructorService.create(createInstructorDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyProfiles(
    @CurrentUser() user: IJwtPayload,
    @Query('tenantId') tenantId?: string,
  ) {
    // If tenantId is provided, get profile for specific tenant
    if (tenantId) {
      return this.instructorService.findByUserAndTenant(user.sub, tenantId);
    }
    // Otherwise, get all profiles for user across all tenants
    return this.instructorService.findByUser(user.sub);
  }

  @Get('tenant/:tenantId')
  async getByTenant(@Param('tenantId') tenantId: string) {
    return this.instructorService.findByTenant(tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateInstructorDto: UpdateInstructorProfileDto,
  ) {
    return this.instructorService.update(id, updateInstructorDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.instructorService.delete(id);
  }
}
