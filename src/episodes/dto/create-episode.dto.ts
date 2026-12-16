import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateEpisodeDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsNotEmpty()
  audioUrl: string;

  @IsInt()
  @Min(1)
  duration: number; // in second

  @IsBoolean()
  @IsOptional()
  featured: boolean;

  @IsUUID()
  @IsNotEmpty()
  podcastId: string;
}
