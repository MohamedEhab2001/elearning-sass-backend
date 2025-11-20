import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Section, SectionDocument } from '../../schemas/section.schema';

@Injectable()
export class SectionService {
  constructor(
    @InjectModel(Section.name) private sectionModel: Model<SectionDocument>,
  ) {}

  /**
   * Create a new section
   */
  async create(createSectionDto: any): Promise<Section> {
    const section = new this.sectionModel(createSectionDto);
    return section.save();
  }

  /**
   * Find all sections for a course
   * Ordered by the 'order' field
   */
  async findByCourse(courseId: string): Promise<Section[]> {
    return this.sectionModel
      .find({ courseId })
      .sort({ order: 1 })
      .exec();
  }

  /**
   * Find a section by ID
   */
  async findById(id: string): Promise<Section> {
    const section = await this.sectionModel.findById(id).exec();

    if (!section) {
      throw new NotFoundException(`Section with ID "${id}" not found`);
    }

    return section;
  }

  /**
   * Update section
   */
  async update(id: string, updateSectionDto: any): Promise<Section> {
    const section = await this.sectionModel
      .findByIdAndUpdate(id, updateSectionDto, { new: true })
      .exec();

    if (!section) {
      throw new NotFoundException(`Section with ID "${id}" not found`);
    }

    return section;
  }

  /**
   * Delete section
   * Note: In production, you might want to also delete associated lessons
   */
  async delete(id: string): Promise<void> {
    const result = await this.sectionModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Section with ID "${id}" not found`);
    }
  }

  /**
   * Reorder sections within a course
   * Updates the order field for multiple sections at once
   */
  async reorder(updates: Array<{ id: string; order: number }>): Promise<void> {
    const bulkOps = updates.map(({ id, order }) => ({
      updateOne: {
        filter: { _id: id },
        update: { order },
      },
    }));

    await this.sectionModel.bulkWrite(bulkOps);
  }
}
