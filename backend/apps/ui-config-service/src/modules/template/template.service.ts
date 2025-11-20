import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RpcException } from '@nestjs/microservices';
import { Template, TemplateDocument } from '../../schemas/template.schema';

@Injectable()
export class TemplateService {
  constructor(
    @InjectModel(Template.name) private templateModel: Model<TemplateDocument>,
  ) {}

  async findAll(): Promise<Template[]> {
    try {
      return await this.templateModel.find().exec();
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve templates',
        error: error.message,
      });
    }
  }

  async findBySlug(slug: string): Promise<Template> {
    try {
      const template = await this.templateModel.findOne({ slug }).exec();

      if (!template) {
        throw new RpcException({
          statusCode: 404,
          message: `Template with slug '${slug}' not found`,
        });
      }

      return template;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve template',
        error: error.message,
      });
    }
  }

  async create(templateData: Partial<Template>): Promise<Template> {
    try {
      const template = new this.templateModel(templateData);
      return await template.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new RpcException({
          statusCode: 409,
          message: `Template with slug '${templateData.slug}' already exists`,
        });
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to create template',
        error: error.message,
      });
    }
  }

  // TODO: Add update and delete methods for template management
  // TODO: Add template validation before creation
}
