export interface ICourseOutline {
  courseId: string;
  totalLessonsCount: number;
  lessons?: Array<{
    lessonId: string;
    sectionId: string;
  }>;
}
