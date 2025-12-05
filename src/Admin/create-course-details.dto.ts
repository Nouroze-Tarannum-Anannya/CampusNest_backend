import { Type } from 'class-transformer';
import { IsString, IsNumber, IsOptional, Length, MaxLength } from 'class-validator';

export class CreateCourseDetailsDto {
  @IsString()
  @Length(2, 100)
  courseName: string;

  @IsString()
  @Length(2, 50)
  courseCode: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsNumber()
  @Type(() => Number)
  credit: number;
}
