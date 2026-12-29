import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('news_events')
export class NewsEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ nullable: true })
  summary: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({
    type: 'enum',
    enum: ['news', 'event'],
    default: 'news',
  })
  type: 'news' | 'event';

  @Column({ type: 'timestamp', nullable: true })
  eventDate: Date;

  @Column({
    type: 'enum',
    enum: ['published', 'draft', 'archived'],
    default: 'draft',
  })
  status: 'published' | 'draft' | 'archived';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}