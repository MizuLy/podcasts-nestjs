import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateEpisodeDto } from './create-episode.dto.js';

export class UpdateEpisodeDto extends PartialType(
  OmitType(CreateEpisodeDto, ['podcastId'] as const),
) {}

// Omit other from adding their episodes into your podcast
