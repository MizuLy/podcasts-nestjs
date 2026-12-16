import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEpisodeDto } from './dto/create-episode.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateEpisodeDto } from './dto/update-episode.dto.js';

@Injectable()
export class EpisodesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateEpisodeDto) {
    const podcast = await this.prisma.podcast.findUnique({
      where: { id: dto.podcastId },
    });
    if (!podcast) throw new NotFoundException('Podcast not found');

    return this.prisma.episode.create({ data: dto });
  }

  async findAll(
    limit = 50,
    page = 1,
    sort: 'asc' | 'desc' = 'desc',
    featured?: boolean,
  ) {
    return this.prisma.episode.findMany({
      take: limit,
      skip: (page - 1) * limit,
      where: { featured },
      orderBy: { createdAt: sort },
    });
  }

  async findOne(id: string) {
    const result = await this.prisma.episode.findUnique({ where: { id } });

    if (!result) throw new NotFoundException('Episode not found');
    return result;
  }

  async update(id: string, dto: UpdateEpisodeDto) {
    const exist = await this.prisma.episode.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Episode not found');

    return this.prisma.episode.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    const exist = await this.prisma.episode.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Episode not found');

    return this.prisma.episode.delete({ where: { id } });
  }
}
