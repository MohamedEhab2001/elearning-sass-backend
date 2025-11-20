import { EnrollmentStatus } from '../types/enrollment-status.enum';

export interface IEnrollment {
  _id?: string;
  tenantId: string;
  courseId: string;
  studentId: string;
  status: EnrollmentStatus;
  enrolledAt: Date;
  completedAt?: Date;
  lastLessonId?: string;
  progressPercent: number;
  totalLessonsCount: number;
  completedLessonsCount: number;
  metadata?: Record<string, any>;
  createdAt?: Date;
  updatedAt?: Date;
}
