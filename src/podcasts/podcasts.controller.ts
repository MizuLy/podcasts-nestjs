import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PodcastsService } from './podcasts.service.js';
import { CreatePodcastDto } from './dto/create-podcast.dto.js';
import { UpdatePodcastDto } from './dto/update-podcast.dto.js';
import { IsPositivePipe } from '../pipes/is-positive.pipe.js';

@Controller('podcasts')
export class PodcastsController {
  constructor(private readonly podcastsService: PodcastsService) {}

  @Post()
  create(@Body() dto: CreatePodcastDto) {
    return this.podcastsService.create(dto);
  }

  @Get()
  findAll(
    @Query(
      'limit',
      new DefaultValuePipe(50) /* supplies 50 datas when no query param */,
      ParseIntPipe,
      IsPositivePipe,
    )
    limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe, IsPositivePipe)
    page: number,
    @Query('sort') sort: 'asc' | 'desc' = 'desc',
  ) {
    return this.podcastsService.findAll(limit, page, sort);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.podcastsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePodcastDto) {
    return this.podcastsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.podcastsService.remove(id);
  }
}
