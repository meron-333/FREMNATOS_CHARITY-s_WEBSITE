import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Program } from './entities/program.entity';
import { CreateProgramDto, UpdateProgramDto } from './dto/program.dto';
import { slugify } from '../common/utils/slugify';

@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(Program)
    private programsRepository: Repository<Program>,
  ) {}

  async findAll(category?: string, status?: string): Promise<Program[]> {
    const query = this.programsRepository.createQueryBuilder('program');
    
    if (category) {
      query.andWhere('program.category = :category', { category });
    }
    if (status) {
      query.andWhere('program.status = :status', { status });
    }
    
    return query.orderBy('program.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Program> {
    const program = await this.programsRepository.findOne({
      where: { id },
    });

    if (!program) {
      throw new NotFoundException(`Program with ID ${id} not found`);
    }

    return program;
  }

  async findBySlug(slug: string): Promise<Program> {
    const program = await this.programsRepository.findOne({
      where: { slug },
    });

    if (!program) {
      throw new NotFoundException(`Program with slug ${slug} not found`);
    }

    return program;
  }

  async create(createDto: CreateProgramDto): Promise<Program> {
    const programSlug = createDto.slug 
      ? createDto.slug 
      : slugify(createDto.title);

    const program = this.programsRepository.create({
      ...createDto,
      slug: programSlug,
      status: createDto.status || 'active',
    });

    return this.programsRepository.save(program);
  }

  async update(id: string, updateDto: UpdateProgramDto): Promise<Program> {
    const program = await this.findOne(id);
    
    if (updateDto.title && !updateDto.slug) {
      updateDto.slug = slugify(updateDto.title);
    }

    Object.assign(program, updateDto);
    return this.programsRepository.save(program);
  }

  async remove(id: string): Promise<void> {
    const program = await this.findOne(id);
    await this.programsRepository.remove(program);
  }
}