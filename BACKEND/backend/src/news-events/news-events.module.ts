import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NewsEventsController } from './news-events.controller';
import { NewsEventsService } from './news-events.service';
import { NewsEvent } from './entities/news-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NewsEvent])],
  controllers: [NewsEventsController],
  providers: [NewsEventsService],
  exports: [NewsEventsService],
})
export class NewsEventsModule {}