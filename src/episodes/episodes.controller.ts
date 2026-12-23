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
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { EpisodesService } from './episodes.service.js';
import { IsPositivePipe } from '../common/pipes/is-positive.pipe.js';
import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { CreateEpisodeDto } from './dto/create-episode.dto.js';
import { UpdateEpisodeDto } from './dto/update-episode.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

// @UseGuards(ApiKeyGuard) FOR GLOBAL GUARD
@Controller('episodes')
export class EpisodesController {
  constructor(private readonly episodeService: EpisodesService) {}

  @UseGuards(JwtAuthGuard) // USE FOR A SPECIFIC HANDLER OR USE IT GLOBALLY FOR EPISODE
  @Post()
  create(@Body() dto: CreateEpisodeDto) {
    return this.episodeService.create(dto);
  }

  @Get()
  findAll(
    @Query('limit', new DefaultValuePipe(50), ParseIntPipe, IsPositivePipe)
    limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe, IsPositivePipe)
    page: number,
    @Query('sort')
    sort: 'asc' | 'desc' = 'desc',
    @Query('featured', new ParseBoolPipe({ optional: true }))
    featured?: boolean,
  ) {
    return this.episodeService.findAll(limit, page, sort, featured);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.episodeService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateEpisodeDto) {
    return this.episodeService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.episodeService.remove(id);
  }
}
