import { LessonStatus } from '../types/lesson-status.enum';

export interface ILessonProgress {
  _id?: string;
  tenantId: string;
  enrollmentId: string;
  courseId: string;
  lessonId: string;
  studentId: string;
  status: LessonStatus;
  secondsWatched?: number;
  lastVisitedAt?: Date;
  completedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
