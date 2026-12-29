import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
import { slugify } from '../common/utils/slugify';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
  ) {}

  async findAll(status?: string): Promise<Project[]> {
    const query = this.projectsRepository.createQueryBuilder('project');
    
    if (status) {
      query.where('project.status = :status', { status });
    }
    
    return query.orderBy('project.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async findBySlug(slug: string): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { slug },
    });

    if (!project) {
      throw new NotFoundException(`Project with slug ${slug} not found`);
    }

    return project;
  }

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    const projectSlug = createProjectDto.slug 
      ? createProjectDto.slug 
      : slugify(createProjectDto.title);

    const project = this.projectsRepository.create({
      ...createProjectDto,
      slug: projectSlug,
      raisedAmount: 0,
    });

    return this.projectsRepository.save(project);
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);
    
    // Update slug if title is changed
    if (updateProjectDto.title && !updateProjectDto.slug) {
      updateProjectDto.slug = slugify(updateProjectDto.title);
    }

    Object.assign(project, updateProjectDto);
    return this.projectsRepository.save(project);
  }

  async remove(id: string): Promise<void> {
    const project = await this.findOne(id);
    await this.projectsRepository.remove(project);
  }

  async getTotalRaised(projectId?: string): Promise<number> {
    const query = this.projectsRepository.createQueryBuilder('project')
      .select('SUM(project.raisedAmount)', 'total');

    if (projectId) {
      query.where('project.id = :projectId', { projectId });
    }

    const result = await query.getRawOne();
    return parseFloat(result?.total || '0');
  }
}