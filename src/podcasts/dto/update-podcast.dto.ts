import { PartialType } from '@nestjs/mapped-types';
import { CreatePodcastDto } from './create-podcast.dto.js';

export class UpdatePodcastDto extends PartialType(CreatePodcastDto) {}
