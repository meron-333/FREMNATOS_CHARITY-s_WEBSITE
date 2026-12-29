import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GalleryImage } from './entities/gallery-image.entity';
import { CreateGalleryImageDto, UpdateGalleryImageDto } from './dto/gallery.dto';

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(GalleryImage)
    private galleryRepository: Repository<GalleryImage>,
  ) {}

  async findAll(category?: string): Promise<GalleryImage[]> {
    const query = this.galleryRepository.createQueryBuilder('image');
    
    if (category) {
      query.where('image.category = :category', { category });
    }
    
    return query.orderBy('image.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<GalleryImage> {
    const image = await this.galleryRepository.findOne({
      where: { id },
    });

    if (!image) {
      throw new NotFoundException(`Gallery image with ID ${id} not found`);
    }

    return image;
  }

  async create(createDto: CreateGalleryImageDto): Promise<GalleryImage> {
    const image = this.galleryRepository.create(createDto);
    return this.galleryRepository.save(image);
  }

  async update(id: string, updateDto: UpdateGalleryImageDto): Promise<GalleryImage> {
    const image = await this.findOne(id);
    Object.assign(image, updateDto);
    return this.galleryRepository.save(image);
  }

  async remove(id: string): Promise<void> {
    const image = await this.findOne(id);
    await this.galleryRepository.remove(image);
  }
}