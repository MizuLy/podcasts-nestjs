import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseBoolPipe,
  ParseEnumPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { EpisodesService } from './episodes.service.js';
import { IsPositivePipe } from '../common/pipes/is-positive.pipe.js';
import { CreateEpisodeDto } from './dto/create-episode.dto.js';
import { UpdateEpisodeDto } from './dto/update-episode.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

// @UseGuards(ApiKeyGuard) FOR GLOBAL GUARD
@Controller('episodes')
export class EpisodesController {
  constructor(private readonly episodeService: EpisodesService) {}

  @UseGuards(JwtAuthGuard) // USE FOR A SPECIFIC HANDLER OR USE IT GLOBALLY FOR EPISODE
  @Post()
  create(@CurrentUser() user: { id: string }, @Body() dto: CreateEpisodeDto) {
    return this.episodeService.create(user.id, dto);
  }

  @Get()
  findAll(
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe, IsPositivePipe)
    limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe, IsPositivePipe)
    page: number,
    @Query(
      'sort',
      new DefaultValuePipe('desc'),
      new ParseEnumPipe({ asc: 'asc', desc: 'desc' }),
    )
    sort: 'asc' | 'desc',
    @Query('featured', new ParseBoolPipe({ optional: true }))
    featured?: boolean,
    @Query('ownerId', new ParseUUIDPipe({ optional: true })) ownerId?: string,
  ) {
    return this.episodeService.findAll(limit, page, sort, featured, ownerId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.episodeService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @CurrentUser() user: { id: string },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEpisodeDto,
  ) {
    return this.episodeService.update(id, dto, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @CurrentUser() user: { id: string },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.episodeService.remove(id, user.id);
  }
}
