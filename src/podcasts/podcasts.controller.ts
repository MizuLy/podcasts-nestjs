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
  ParseUUIDPipe,
  UseGuards,
  ParseEnumPipe,
} from '@nestjs/common';
import { PodcastsService } from './podcasts.service.js';
import { CreatePodcastDto } from './dto/create-podcast.dto.js';
import { UpdatePodcastDto } from './dto/update-podcast.dto.js';
import { IsPositivePipe } from '../common/pipes/is-positive.pipe.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('podcasts')
export class PodcastsController {
  constructor(private readonly podcastsService: PodcastsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@CurrentUser() user: { id: string }, @Body() dto: CreatePodcastDto) {
    return this.podcastsService.create(user.id, dto);
  }

  @Get()
  findAll(
    @Query(
      'limit',
      new DefaultValuePipe(20) /* supplies 20 datas when no query param */,
      ParseIntPipe,
      IsPositivePipe,
    )
    limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe, IsPositivePipe)
    page: number,
    @Query(
      'sort',
      new DefaultValuePipe('desc'),
      new ParseEnumPipe({ asc: 'asc', desc: 'desc' }),
    )
    sort: 'asc' | 'desc' = 'desc',
  ) {
    return this.podcastsService.findAll(limit, page, sort);
  }

  @Get(':id/episodes')
  findEpisodes(
    @Param('id', ParseUUIDPipe) id: string,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe, IsPositivePipe)
    limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe, IsPositivePipe)
    page: number,
  ) {
    return this.podcastsService.findEpisodes(id, limit, page);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.podcastsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @CurrentUser()
    user: { id: string },
    @Param('id', ParseUUIDPipe)
    id: string,
    @Body() dto: UpdatePodcastDto,
  ) {
    return this.podcastsService.update(id, user.id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @CurrentUser() user: { id: string },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.podcastsService.remove(id, user.id);
  }
}
