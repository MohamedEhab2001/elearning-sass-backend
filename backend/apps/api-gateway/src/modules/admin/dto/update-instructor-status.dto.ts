import { IsEnum, IsNotEmpty } from 'class-validator';

export enum InstructorStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  SUSPENDED = 'suspended',
}

export class UpdateInstructorStatusDto {
  @IsEnum(InstructorStatus)
  @IsNotEmpty()
  status: InstructorStatus;
}
