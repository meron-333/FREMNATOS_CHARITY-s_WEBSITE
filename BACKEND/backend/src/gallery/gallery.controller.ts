import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GalleryService } from './gallery.service';
import { CreateGalleryImageDto, UpdateGalleryImageDto } from './dto/gallery.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('Gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all gallery images' })
  findAll(@Query('category') category?: string) {
    return this.galleryService.findAll(category);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get gallery image by ID' })
  findOne(@Param('id') id: string) {
    return this.galleryService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new gallery image (admin only)' })
  create(@Body() createDto: CreateGalleryImageDto) {
    return this.galleryService.create(createDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a gallery image (admin only)' })
  update(@Param('id') id: string, @Body() updateDto: UpdateGalleryImageDto) {
    return this.galleryService.update(id, updateDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a gallery image (admin only)' })
  remove(@Param('id') id: string) {
    return this.galleryService.remove(id);
  }
}