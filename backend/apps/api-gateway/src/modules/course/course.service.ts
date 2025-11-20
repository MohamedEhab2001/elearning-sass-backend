import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  CreateCourseDto,
  UpdateCourseDto,
  CreateSectionDto,
  UpdateSectionDto,
  CreateLessonDto,
  UpdateLessonDto,
} from '@app/common';
import {
  SERVICES,
  COURSE_PATTERNS,
  SECTION_PATTERNS,
  LESSON_PATTERNS,
} from '@app/messaging';

/**
 * Course Service in API Gateway
 * Proxies requests to the course-service for course, section, and lesson operations
 */
@Injectable()
export class CourseService {
  constructor(
    @Inject(SERVICES.COURSE_SERVICE) private courseClient: ClientProxy,
  ) {}

  // Course operations
  async createCourse(createCourseDto: CreateCourseDto) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.CREATE, createCourseDto),
    );
  }

  async findCoursesByTenant(tenantId: string, filters?: any) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.FIND_BY_TENANT, {
        tenantId,
        filters,
      }),
    );
  }

  async findCourseById(id: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.FIND_BY_ID, id),
    );
  }

  async findCourseBySlug(tenantId: string, slug: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.FIND_BY_SLUG, {
        tenantId,
        slug,
      }),
    );
  }

  async findCoursesByInstructor(instructorId: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.FIND_BY_INSTRUCTOR, instructorId),
    );
  }

  async updateCourse(id: string, updateCourseDto: UpdateCourseDto) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.UPDATE, {
        id,
        updateCourseDto,
      }),
    );
  }

  async deleteCourse(id: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.DELETE, id),
    );
  }

  async publishCourse(id: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.PUBLISH, id),
    );
  }

  async archiveCourse(id: string) {
    return firstValueFrom(
      this.courseClient.send(COURSE_PATTERNS.ARCHIVE, id),
    );
  }

  // Section operations
  async createSection(createSectionDto: CreateSectionDto) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.CREATE, createSectionDto),
    );
  }

  async findSectionsByCourse(courseId: string) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.FIND_BY_COURSE, courseId),
    );
  }

  async findSectionById(id: string) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.FIND_BY_ID, id),
    );
  }

  async updateSection(id: string, updateSectionDto: UpdateSectionDto) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.UPDATE, {
        id,
        updateSectionDto,
      }),
    );
  }

  async deleteSection(id: string) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.DELETE, id),
    );
  }

  async reorderSections(updates: Array<{ id: string; order: number }>) {
    return firstValueFrom(
      this.courseClient.send(SECTION_PATTERNS.REORDER, updates),
    );
  }

  // Lesson operations
  async createLesson(createLessonDto: CreateLessonDto) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.CREATE, createLessonDto),
    );
  }

  async findLessonsByCourse(courseId: string, sectionId?: string) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.FIND_BY_COURSE, {
        courseId,
        sectionId,
      }),
    );
  }

  async findLessonsBySection(sectionId: string) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.FIND_BY_SECTION, sectionId),
    );
  }

  async findLessonById(id: string) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.FIND_BY_ID, id),
    );
  }

  async updateLesson(id: string, updateLessonDto: UpdateLessonDto) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.UPDATE, {
        id,
        updateLessonDto,
      }),
    );
  }

  async deleteLesson(id: string) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.DELETE, id),
    );
  }

  async reorderLessons(updates: Array<{ id: string; order: number }>) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.REORDER, updates),
    );
  }

  async getPreviewLessons(courseId: string) {
    return firstValueFrom(
      this.courseClient.send(LESSON_PATTERNS.GET_PREVIEW_LESSONS, courseId),
    );
  }
}
