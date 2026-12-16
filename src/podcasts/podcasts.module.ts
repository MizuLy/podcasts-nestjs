import { Module } from '@nestjs/common';
import { PodcastsService } from './podcasts.service.js';
import { PodcastsController } from './podcasts.controller.js';

@Module({
  controllers: [PodcastsController],
  providers: [PodcastsService],
})
export class PodcastsModule {}
