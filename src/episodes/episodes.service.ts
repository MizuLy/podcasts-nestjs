import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEpisode } from './dto/create-episode.dto.js';

@Injectable()
export class EpisodesService {
  private episodes: (CreateEpisode & { id: string })[] = [];

  findAll(sort: 'asc' | 'desc' = 'desc') {
    const list = [...this.episodes].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    return sort === 'asc' ? list : list.reverse();
  }

  findFeatured() {
    return this.episodes.filter((e) => e.featured);
  }

  findOne(id: string) {
    const episode = this.episodes.find((e) => e.id === id);
    if (!episode) throw new NotFoundException(`Episode ${id} not found`);
    return episode;
  }

  create(input: CreateEpisode) {
    const episode = { id: crypto.randomUUID(), ...input };
    this.episodes.push(episode);
    return episode;
  }
}
