import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RpcException } from '@nestjs/microservices';
import { TenantTheme, TenantThemeDocument } from '../../schemas/tenant-theme.schema';
import { ThemeConfig } from '../../schemas/template.schema';

@Injectable()
export class ThemeService {
  constructor(
    @InjectModel(TenantTheme.name) private tenantThemeModel: Model<TenantThemeDocument>,
  ) {}

  async getTheme(tenantId: string): Promise<TenantTheme | null> {
    try {
      const theme = await this.tenantThemeModel.findOne({ tenantId }).exec();
      return theme;
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to retrieve theme',
        error: error.message,
      });
    }
  }

  async createOrUpdateTheme(tenantId: string, themeData: ThemeConfig): Promise<TenantTheme> {
    try {
      const theme = await this.tenantThemeModel.findOneAndUpdate(
        { tenantId },
        { theme: themeData },
        { new: true, upsert: true }
      ).exec();

      return theme;
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to update theme',
        error: error.message,
      });
    }
  }

  async updateTheme(tenantId: string, themeData: Partial<ThemeConfig>): Promise<TenantTheme> {
    try {
      const existingTheme = await this.getTheme(tenantId);

      if (!existingTheme) {
        throw new RpcException({
          statusCode: 404,
          message: `Theme for tenant '${tenantId}' not found`,
        });
      }

      // Merge existing theme with new data
      const updatedTheme = {
        ...existingTheme.theme,
        ...themeData,
      };

      return this.createOrUpdateTheme(tenantId, updatedTheme as ThemeConfig);
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to update theme',
        error: error.message,
      });
    }
  }

  async deleteTheme(tenantId: string): Promise<{ message: string }> {
    try {
      const result = await this.tenantThemeModel.findOneAndDelete({ tenantId }).exec();

      if (!result) {
        throw new RpcException({
          statusCode: 404,
          message: `Theme for tenant '${tenantId}' not found`,
        });
      }

      return { message: 'Theme deleted successfully' };
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to delete theme',
        error: error.message,
      });
    }
  }

  // TODO: Add theme validation
  // TODO: Add theme preset support
}
