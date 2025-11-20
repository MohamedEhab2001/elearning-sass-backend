import { IsString, IsNotEmpty } from 'class-validator';

export class FindByHostDto {
  @IsString()
  @IsNotEmpty()
  host: string;
}
