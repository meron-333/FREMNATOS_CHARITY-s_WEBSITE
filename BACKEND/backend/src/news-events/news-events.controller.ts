import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NewsEventsService } from './news-events.service';
import { CreateNewsEventDto, UpdateNewsEventDto } from './dto/news-event.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('News & Events')
@Controller('news-events')
export class NewsEventsController {
  constructor(private readonly newsEventsService: NewsEventsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all news and events' })
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    return this.newsEventsService.findAll(type, status);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get news/event by ID' })
  findOne(@Param('id') id: string) {
    return this.newsEventsService.findOne(id);
  }

  @Public()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get news/event by slug' })
  findBySlug(@Param('slug') slug: string) {
    return this.newsEventsService.findBySlug(slug);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new news/event (admin only)' })
  create(@Body() createDto: CreateNewsEventDto) {
    return this.newsEventsService.create(createDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a news/event (admin only)' })
  update(@Param('id') id: string, @Body() updateDto: UpdateNewsEventDto) {
    return this.newsEventsService.update(id, updateDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a news/event (admin only)' })
  remove(@Param('id') id: string) {
    return this.newsEventsService.remove(id);
  }
}