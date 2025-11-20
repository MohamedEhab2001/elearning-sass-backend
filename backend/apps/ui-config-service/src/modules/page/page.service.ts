import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RpcException } from '@nestjs/microservices';
import { Page, PageDocument } from '../../schemas/page.schema';

@Injectable()
export class PageService {
  constructor(
    @InjectModel(Page.name) private pageModel: Model<PageDocument>,
  ) {}

  async findByTenantId(tenantId: string): Promise<Page[]> {
    try {
      return await this.pageModel.find({ tenantId }).exec();
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve pages',
        error: error.message,
      });
    }
  }

  async findById(pageId: string): Promise<Page> {
    try {
      const page = await this.pageModel.findById(pageId).exec();

      if (!page) {
        throw new RpcException({
          statusCode: 404,
          message: `Page with ID '${pageId}' not found`,
        });
      }

      return page;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve page',
        error: error.message,
      });
    }
  }

  async create(pageData: Partial<Page>): Promise<Page> {
    try {
      const page = new this.pageModel(pageData);
      return await page.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new RpcException({
          statusCode: 409,
          message: `Page with path '${pageData.path}' already exists for this tenant`,
        });
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to create page',
        error: error.message,
      });
    }
  }

  async update(pageId: string, pageData: Partial<Page>): Promise<Page> {
    try {
      const page = await this.pageModel
        .findByIdAndUpdate(pageId, pageData, { new: true })
        .exec();

      if (!page) {
        throw new RpcException({
          statusCode: 404,
          message: `Page with ID '${pageId}' not found`,
        });
      }

      return page;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to update page',
        error: error.message,
      });
    }
  }

  async delete(pageId: string): Promise<{ message: string }> {
    try {
      const result = await this.pageModel.findByIdAndDelete(pageId).exec();

      if (!result) {
        throw new RpcException({
          statusCode: 404,
          message: `Page with ID '${pageId}' not found`,
        });
      }

      return { message: 'Page deleted successfully' };
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to delete page',
        error: error.message,
      });
    }
  }

  // TODO: Add page duplication functionality
  // TODO: Add page reordering within tenant
}
