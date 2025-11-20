import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RpcException } from '@nestjs/microservices';
import { Section, SectionDocument } from '../../schemas/section.schema';

@Injectable()
export class SectionService {
  constructor(
    @InjectModel(Section.name) private sectionModel: Model<SectionDocument>,
  ) {}

  async findByPageId(pageId: string): Promise<Section[]> {
    try {
      return await this.sectionModel
        .find({ pageId })
        .sort({ order: 1 })
        .exec();
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve sections',
        error: error.message,
      });
    }
  }

  async findById(sectionId: string): Promise<Section> {
    try {
      const section = await this.sectionModel.findById(sectionId).exec();

      if (!section) {
        throw new RpcException({
          statusCode: 404,
          message: `Section with ID '${sectionId}' not found`,
        });
      }

      return section;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve section',
        error: error.message,
      });
    }
  }

  async create(sectionData: Partial<Section>): Promise<Section> {
    try {
      const section = new this.sectionModel(sectionData);
      return await section.save();
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to create section',
        error: error.message,
      });
    }
  }

  async update(sectionId: string, sectionData: Partial<Section>): Promise<Section> {
    try {
      const section = await this.sectionModel
        .findByIdAndUpdate(sectionId, sectionData, { new: true })
        .exec();

      if (!section) {
        throw new RpcException({
          statusCode: 404,
          message: `Section with ID '${sectionId}' not found`,
        });
      }

      return section;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to update section',
        error: error.message,
      });
    }
  }

  async delete(sectionId: string): Promise<{ message: string }> {
    try {
      const result = await this.sectionModel.findByIdAndDelete(sectionId).exec();

      if (!result) {
        throw new RpcException({
          statusCode: 404,
          message: `Section with ID '${sectionId}' not found`,
        });
      }

      return { message: 'Section deleted successfully' };
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to delete section',
        error: error.message,
      });
    }
  }

  async reorder(pageId: string, sectionOrders: { sectionId: string; order: number }[]): Promise<Section[]> {
    try {
      const updatePromises = sectionOrders.map(({ sectionId, order }) =>
        this.sectionModel.findByIdAndUpdate(sectionId, { order }, { new: true }).exec()
      );

      await Promise.all(updatePromises);
      return this.findByPageId(pageId);
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to reorder sections',
        error: error.message,
      });
    }
  }

  // TODO: Add section duplication functionality
  // TODO: Add bulk section operations (create, update, delete)
}
