import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEpisodeDto } from './dto/create-episode.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateEpisodeDto } from './dto/update-episode.dto.js';

@Injectable()
export class EpisodesService {
  constructor(private readonly prisma: PrismaService) {}

  private async findOwned(id: string, userId: string) {
    const episode = await this.findOne(id);
    if (episode.ownerId !== userId)
      throw new ForbiddenException('Unauthorized');
  }

  async create(userId: string, dto: CreateEpisodeDto) {
    const podcast = await this.prisma.podcast.findUnique({
      where: { id: dto.podcastId },
    });
    if (!podcast) throw new NotFoundException('Podcast not found');
    if (podcast.ownerId !== userId)
      throw new ForbiddenException('Unauthorized');

    return this.prisma.episode.create({ data: { ...dto, ownerId: userId } });
  }

  async findAll(
    limit = 20,
    page = 1,
    sort: 'asc' | 'desc' = 'desc',
    featured?: boolean,
    ownerId?: string,
  ) {
    const take = Math.min(limit, 100);
    const where = { featured, ownerId };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.episode.findMany({
        where,
        take,
        skip: (page - 1) * limit,
        orderBy: { createdAt: sort },
      }),
      this.prisma.episode.count({ where }),
    ]);

    return {
      data,
      meta: { total, page, limit: take, totalPage: Math.ceil(total / take) },
    };
  }

  async findOne(id: string) {
    const result = await this.prisma.episode.findUnique({ where: { id } });

    if (!result) throw new NotFoundException('Episode not found');
    return result;
  }

  async update(id: string, dto: UpdateEpisodeDto, userId: string) {
    await this.findOwned(id, userId);

    return this.prisma.episode.update({ where: { id }, data: dto });
  }

  async remove(id: string, userId: string) {
    await this.findOwned(id, userId);

    return this.prisma.episode.delete({ where: { id } });
  }
}
