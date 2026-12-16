import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePodcastDto } from './dto/create-podcast.dto.js';
import { UpdatePodcastDto } from './dto/update-podcast.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PodcastsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePodcastDto) {
    return await this.prisma.podcast.create({ data: dto });
  }

  async findAll(limit = 50, page = 1, sort: 'asc' | 'desc' = 'desc') {
    return this.prisma.podcast.findMany({
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { createdAt: sort },
    });
  }

  async findOne(id: string) {
    const result = await this.prisma.podcast.findUnique({ where: { id } });

    if (!result) throw new NotFoundException('Podcast not found');
    return result;
  }

  async update(id: string, dto: UpdatePodcastDto) {
    const exist = await this.prisma.podcast.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Podcast not found');

    return await this.prisma.podcast.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    const exist = await this.prisma.podcast.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Podcast not found');

    return await this.prisma.podcast.delete({ where: { id } });
  }
}
