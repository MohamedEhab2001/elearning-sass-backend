import { Controller, Get, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@app/common';
import {
  AUTH_PATTERNS,
  INSTRUCTOR_PATTERNS,
  COURSE_PATTERNS,
  PAYMENT_PATTERNS,
  SERVICES
} from '@app/messaging';

@Controller('admin/overview')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminOverviewController {
  constructor(
    @Inject(SERVICES.AUTH_SERVICE) private readonly authClient: ClientProxy,
    @Inject(SERVICES.INSTRUCTOR_SERVICE) private readonly instructorClient: ClientProxy,
    @Inject(SERVICES.COURSE_SERVICE) private readonly courseClient: ClientProxy,
    @Inject(SERVICES.PAYMENT_SERVICE) private readonly paymentClient: ClientProxy,
  ) {}

  @Get()
  async getOverview() {
    // TODO: Implement caching for admin overview stats
    // TODO: Consider adding date range filters for financial data

    const [
      tenantsCount,
      instructorsCount,
      studentsCount,
      coursesCount,
      financialOverview,
    ] = await Promise.all([
      firstValueFrom(this.instructorClient.send(INSTRUCTOR_PATTERNS.ADMIN_GET_TENANTS_COUNT, {})),
      firstValueFrom(this.authClient.send(AUTH_PATTERNS.ADMIN_GET_INSTRUCTORS_COUNT, {})),
      firstValueFrom(this.authClient.send(AUTH_PATTERNS.ADMIN_GET_STUDENTS_COUNT, {})),
      firstValueFrom(this.courseClient.send(COURSE_PATTERNS.ADMIN_GET_COURSES_COUNT, {})),
      firstValueFrom(this.paymentClient.send(PAYMENT_PATTERNS.ADMIN_GET_FINANCIAL_OVERVIEW, {})),
    ]);

    return {
      totals: {
        tenants: tenantsCount,
        instructors: instructorsCount,
        students: studentsCount,
        courses: coursesCount,
      },
      financials: financialOverview,
    };
  }
}
