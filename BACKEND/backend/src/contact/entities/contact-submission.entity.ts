import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('contacts')
export class ContactSubmission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Column()
  phoneNumber: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  involvedMethod: string;

  @Column({ nullable: true })
  volunteerRole: string;

  @Column({ nullable: true })
  subject: string;

  @CreateDateColumn()
  createdAt: Date;
}
