import { IsString, IsObject, IsNotEmpty } from 'class-validator';

export class SendTemplateEmailDto {
  @IsString({ each: true })
  @IsNotEmpty()
  to: string | string[];

  @IsString()
  @IsNotEmpty()
  templateKey: string;

  @IsObject()
  @IsNotEmpty()
  variables: Record<string, any>;
}
