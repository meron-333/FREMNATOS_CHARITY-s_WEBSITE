import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Donation } from './entities/donation.entity';
import { CreateDonationDto, UpdateDonationDto } from './dto/donation.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DonationsService {
  constructor(
    @InjectRepository(Donation)
    private donationsRepository: Repository<Donation>,
  ) {}

  async findAll(projectId?: string, status?: string): Promise<Donation[]> {
    const query = this.donationsRepository.createQueryBuilder('donation')
      .leftJoinAndSelect('donation.project', 'project');

    if (projectId) {
      query.andWhere('donation.projectId = :projectId', { projectId });
    }
    if (status) {
      query.andWhere('donation.status = :status', { status });
    }

    return query.orderBy('donation.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Donation> {
    const donation = await this.donationsRepository.findOne({
      where: { id },
      relations: ['project'],
    });

    if (!donation) {
      throw new NotFoundException(`Donation with ID ${id} not found`);
    }

    return donation;
  }

  async create(createDto: CreateDonationDto): Promise<Donation> {
    const donation = this.donationsRepository.create({
      ...createDto,
      transactionId: `txn_${uuidv4()}`,
      currency: createDto.currency || 'USD',
      status: 'pending',
    });

    const savedDonation = await this.donationsRepository.save(donation);

    // If there's a project, update the raised amount
    if (createDto.projectId) {
      await this.updateProjectRaisedAmount(createDto.projectId);
    }

    return savedDonation;
  }

  async update(id: string, updateDto: UpdateDonationDto): Promise<Donation> {
    const donation = await this.findOne(id);
    
    const oldProjectId = donation.projectId;
    Object.assign(donation, updateDto);
    
    const savedDonation = await this.donationsRepository.save(donation);

    // Update project raised amounts if status changed to completed
    if (updateDto.status === 'completed' && oldProjectId) {
      await this.updateProjectRaisedAmount(oldProjectId);
    }

    return savedDonation;
  }

  async getTotalDonations(projectId?: string): Promise<number> {
    const query = this.donationsRepository.createQueryBuilder('donation')
      .select('SUM(donation.amount)', 'total')
      .where('donation.status = :status', { status: 'completed' });

    if (projectId) {
      query.andWhere('donation.projectId = :projectId', { projectId });
    }

    const result = await query.getRawOne();
    return parseFloat(result?.total || '0');
  }

  private async updateProjectRaisedAmount(projectId: string): Promise<void> {
    // This would be handled by a database trigger or a separate service
    // For now, we'll leave it as a placeholder
  }
}