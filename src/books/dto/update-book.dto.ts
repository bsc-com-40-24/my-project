/*import {PartialType} from '@nestjs/mapped-types';
import { CreateBookDto } from './create-book.dto';
export class UpdateBookDto extends PartialType(CreateBookDto){} */
import { from } from "rxjs";
import {IsString, IsOptional} from 'class-validator';
export class UpdateBookDto{
  @IsOptional()
  @IsString()
  genre?: string;
  @IsOptional()
  @IsString()
  title?: string;
  @IsOptional()
  @IsString()
  author?: string;
}