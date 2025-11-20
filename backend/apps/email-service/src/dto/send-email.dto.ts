import { IsEmail, IsNotEmpty, IsString, IsOptional, IsEnum } from 'class-validator';
import { TemplateKey } from '../interfaces/email-template.interface';

export class SendRawEmailDto {
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsString()
  @IsNotEmpty()
  html: string;

  @IsString()
  @IsOptional()
  text?: string;

  @IsString()
  @IsOptional()
  from?: string;
}

export class SendTemplateEmailDto {
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @IsEnum(TemplateKey)
  @IsNotEmpty()
  templateKey: TemplateKey;

  @IsNotEmpty()
  templateData: any; // Will be validated based on templateKey

  @IsString()
  @IsOptional()
  from?: string;
}

// Alternative simpler DTO from incoming branch
export class SendEmailDto {
  @IsString({ each: true })
  to: string | string[];

  @IsString()
  subject: string;

  @IsOptional()
  @IsString()
  html?: string;

  @IsOptional()
  @IsString()
  text?: string;
}
