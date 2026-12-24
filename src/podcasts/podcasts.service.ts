import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePodcastDto } from './dto/create-podcast.dto.js';
import { UpdatePodcastDto } from './dto/update-podcast.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PodcastsService {
  constructor(private readonly prisma: PrismaService) {}

  private async findOwned(id: string, userId: string) {
    const podcast = await this.findOne(id);
    if (podcast.ownerId !== userId)
      throw new ForbiddenException('Unauthorized');
  }

  async create(userId: string, dto: CreatePodcastDto) {
    return this.prisma.podcast.create({ data: { ...dto, ownerId: userId } });
  }

  async findAll(limit = 20, page = 1, sort: 'asc' | 'desc' = 'desc') {
    const take = Math.min(limit, 100);

    const [data, total] = await this.prisma.$transaction([
      this.prisma.podcast.findMany({
        take,
        skip: (page - 1) * take,
        orderBy: { createdAt: sort },
      }),
      this.prisma.podcast.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  async findEpisodes(id: string, limit = 20, page = 1) {
    await this.findOne(id); // 404 if podcast doesn't exist

    const take = Math.min(limit, 100);
    const where = { podcastId: id };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.episode.findMany({
        where,
        take,
        skip: (page - 1) * take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.episode.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  async findOne(id: string) {
    const result = await this.prisma.podcast.findUnique({ where: { id } });

    if (!result) throw new NotFoundException('Podcast not found');
    return result;
  }

  async update(id: string, userId: string, dto: UpdatePodcastDto) {
    // const exist = await this.prisma.podcast.findUnique({ where: { id } });
    // if (!exist) throw new NotFoundException('Podcast not found');
    await this.findOwned(id, userId);

    return this.prisma.podcast.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, userId: string) {
    // const exist = await this.prisma.podcast.findUnique({ where: { id } });
    // if (!exist) throw new NotFoundException('Podcast not found');
    await this.findOwned(id, userId);

    return this.prisma.podcast.delete({ where: { id } });
  }
}
