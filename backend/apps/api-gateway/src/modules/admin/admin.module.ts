import { Module } from '@nestjs/common';
import { MessagingModule } from '@app/messaging';
import { AdminOverviewController } from './controllers/admin-overview.controller';
import { AdminTenantsController } from './controllers/admin-tenants.controller';
import { AdminInstructorsController } from './controllers/admin-instructors.controller';
import { AdminCoursesController } from './controllers/admin-courses.controller';
import { AdminCommissionTiersController } from './controllers/admin-commission-tiers.controller';
import { AdminPayoutRequestsController } from './controllers/admin-payout-requests.controller';

@Module({
  imports: [MessagingModule],
  controllers: [
    AdminOverviewController,
    AdminTenantsController,
    AdminInstructorsController,
    AdminCoursesController,
    AdminCommissionTiersController,
    AdminPayoutRequestsController,
  ],
})
export class AdminModule {}
