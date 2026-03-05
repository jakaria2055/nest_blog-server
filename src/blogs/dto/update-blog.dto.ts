// src/blogs/dto/update-blog.dto.ts
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateBlogDto {
  @ApiPropertyOptional({ example: 'Updated Blog Title' })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ example: 'Updated blog content...' })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  content?: string;
}
