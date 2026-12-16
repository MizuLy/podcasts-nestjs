import { IsString } from 'class-validator';

export class CreatePodcastDto {
  @IsString()
  title: string;
}
