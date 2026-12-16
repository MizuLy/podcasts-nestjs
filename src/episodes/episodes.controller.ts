import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { EpisodesService } from './episodes.service.js';
import { ConfigService } from '../config/config.service.js';
import { IsPositivePipe } from '../pipes/is-positive.pipe.js';
import { ApiKeyGuard } from '../guards/api-key.guard.js';

// @UseGuards(ApiKeyGuard) FOR GLOBAL GUARD
@Controller('episodes')
export class EpisodesController {
  constructor(
    private episodeService: EpisodesService,
    private configService: ConfigService,
  ) {}

  @Get()
  findAll(
    @Query('sort') sort: 'asc' | 'desc' = 'desc',
    @Query('limit', new DefaultValuePipe(100), ParseIntPipe, IsPositivePipe)
    limit: number,
  ) {
    return this.episodeService.findAll(sort);
  }

  @Get('featured')
  findFeatured() {
    return this.episodeService.findFeatured();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    console.log(id);
    const episode = await this.episodeService.findOne(id);
    if (!episode) {
      throw new HttpException('episode not found', HttpStatus.NOT_FOUND);
    }

    return episode;
  }

  @UseGuards(ApiKeyGuard) // USE FOR A SPECIFIC HANDLER OR USE IT GLOBALLY FOR EPISODE
  @Post()
  create(@Body(ValidationPipe) input: any) {
    console.log(input);
    return this.episodeService.create(input);
  }
}
