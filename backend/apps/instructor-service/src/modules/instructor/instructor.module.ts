import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InstructorController } from './instructor.controller';
import { InstructorService } from './instructor.service';
import { InstructorProfile, InstructorProfileSchema } from '../../schemas/instructor-profile.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: InstructorProfile.name, schema: InstructorProfileSchema },
    ]),
  ],
  controllers: [InstructorController],
  providers: [InstructorService],
  exports: [InstructorService],
})
export class InstructorModule {}
