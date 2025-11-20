import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Lesson, LessonDocument } from '../../schemas/lesson.schema';

@Injectable()
export class LessonService {
  constructor(
    @InjectModel(Lesson.name) private lessonModel: Model<LessonDocument>,
  ) {}

  /**
   * Create a new lesson
   */
  async create(createLessonDto: any): Promise<Lesson> {
    const lesson = new this.lessonModel(createLessonDto);
    return lesson.save();
  }

  /**
   * Find all lessons for a course
   * Optionally filter by section
   */
  async findByCourse(
    courseId: string,
    sectionId?: string,
  ): Promise<Lesson[]> {
    const query: any = { courseId };

    if (sectionId) {
      query.sectionId = sectionId;
    }

    return this.lessonModel
      .find(query)
      .sort({ order: 1 })
      .exec();
  }

  /**
   * Find all lessons for a section
   */
  async findBySection(sectionId: string): Promise<Lesson[]> {
    return this.lessonModel
      .find({ sectionId })
      .sort({ order: 1 })
      .exec();
  }

  /**
   * Find a lesson by ID
   */
  async findById(id: string): Promise<Lesson> {
    const lesson = await this.lessonModel.findById(id).exec();

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID "${id}" not found`);
    }

    return lesson;
  }

  /**
   * Update lesson
   */
  async update(id: string, updateLessonDto: any): Promise<Lesson> {
    const lesson = await this.lessonModel
      .findByIdAndUpdate(id, updateLessonDto, { new: true })
      .exec();

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID "${id}" not found`);
    }

    return lesson;
  }

  /**
   * Delete lesson
   */
  async delete(id: string): Promise<void> {
    const result = await this.lessonModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Lesson with ID "${id}" not found`);
    }
  }

  /**
   * Reorder lessons within a section
   * Updates the order field for multiple lessons at once
   */
  async reorder(updates: Array<{ id: string; order: number }>): Promise<void> {
    const bulkOps = updates.map(({ id, order }) => ({
      updateOne: {
        filter: { _id: id },
        update: { order },
      },
    }));

    await this.lessonModel.bulkWrite(bulkOps);
  }

  /**
   * Get preview lessons (for students before purchase)
   */
  async getPreviewLessons(courseId: string): Promise<Lesson[]> {
    return this.lessonModel
      .find({ courseId, isPreview: true })
      .sort({ order: 1 })
      .exec();
  }
}
