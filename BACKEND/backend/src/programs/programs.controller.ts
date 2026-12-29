import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProgramsService } from './programs.service';
import { CreateProgramDto, UpdateProgramDto } from './dto/program.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('Programs')
@Controller('programs')
export class ProgramsController {
  constructor(private readonly programsService: ProgramsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all programs' })
  findAll(
    @Query('category') category?: string,
    @Query('status') status?: string,
  ) {
    return this.programsService.findAll(category, status);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get program by ID' })
  findOne(@Param('id') id: string) {
    return this.programsService.findOne(id);
  }

  @Public()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get program by slug' })
  findBySlug(@Param('slug') slug: string) {
    return this.programsService.findBySlug(slug);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new program (admin only)' })
  create(@Body() createDto: CreateProgramDto) {
    return this.programsService.create(createDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'volunteer')
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a program (admin only)' })
  update(@Param('id') id: string, @Body() updateDto: UpdateProgramDto) {
    return this.programsService.update(id, updateDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a program (admin only)' })
  remove(@Param('id') id: string) {
    return this.programsService.remove(id);
  }
}