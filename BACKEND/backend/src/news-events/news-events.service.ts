import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewsEvent } from './entities/news-event.entity';
import { CreateNewsEventDto, UpdateNewsEventDto } from './dto/news-event.dto';
import { slugify } from '../common/utils/slugify';

@Injectable()
export class NewsEventsService {
  constructor(
    @InjectRepository(NewsEvent)
    private newsEventsRepository: Repository<NewsEvent>,
  ) {}

  async findAll(type?: string, status?: string): Promise<NewsEvent[]> {
    const query = this.newsEventsRepository.createQueryBuilder('newsEvent');
    
    if (type) {
      query.andWhere('newsEvent.type = :type', { type });
    }
    if (status) {
      query.andWhere('newsEvent.status = :status', { status });
    }
    
    return query.orderBy('newsEvent.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<NewsEvent> {
    const item = await this.newsEventsRepository.findOne({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException(`News/Event with ID ${id} not found`);
    }

    return item;
  }

  async findBySlug(slug: string): Promise<NewsEvent> {
    const item = await this.newsEventsRepository.findOne({
      where: { slug },
    });

    if (!item) {
      throw new NotFoundException(`News/Event with slug ${slug} not found`);
    }

    return item;
  }

  async create(createDto: CreateNewsEventDto): Promise<NewsEvent> {
    const eventSlug = createDto.slug 
      ? createDto.slug 
      : slugify(createDto.title);

    const newsEvent = this.newsEventsRepository.create({
      ...createDto,
      slug: eventSlug,
    });

    return this.newsEventsRepository.save(newsEvent);
  }

  async update(id: string, updateDto: UpdateNewsEventDto): Promise<NewsEvent> {
    const newsEvent = await this.findOne(id);
    
    if (updateDto.title && !updateDto.slug) {
      updateDto.slug = slugify(updateDto.title);
    }

    Object.assign(newsEvent, updateDto);
    return this.newsEventsRepository.save(newsEvent);
  }

  async remove(id: string): Promise<void> {
    const newsEvent = await this.findOne(id);
    await this.newsEventsRepository.remove(newsEvent);
  }
}