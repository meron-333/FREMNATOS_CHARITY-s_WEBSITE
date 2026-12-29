import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactSubmission } from './entities/contact-submission.entity';
import { CreateContactSubmissionDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactSubmission)
    private contactRepository: Repository<ContactSubmission>,
  ) {}

  async create(input: CreateContactSubmissionDto): Promise<ContactSubmission> {
    const submission = this.contactRepository.create({
      fullName: input.fullName.trim(),
      phoneNumber: input.phoneNumber.trim(),
      email: input.email.trim(),
      involvedMethod: input.involvedMethod?.trim(),
      volunteerRole: input.volunteerRole?.trim(),
      subject: input.subject?.trim(),
    });

    return this.contactRepository.save(submission);
  }

  async findAll(): Promise<ContactSubmission[]> {
    return this.contactRepository.find({
      order: { createdAt: 'DESC' },
    });
  }
}
