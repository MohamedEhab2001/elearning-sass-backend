import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfigModule, AppConfigService } from '@app/config';
import { TemplateModule } from './modules/template/template.module';
import { PageModule } from './modules/page/page.module';
import { SectionModule } from './modules/section/section.module';
import { ThemeModule } from './modules/theme/theme.module';

@Module({
  imports: [
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        uri: configService.database.uri,
      }),
      inject: [AppConfigService],
    }),
    TemplateModule,
    PageModule,
    SectionModule,
    ThemeModule,
  ],
})
export class AppModule {}
