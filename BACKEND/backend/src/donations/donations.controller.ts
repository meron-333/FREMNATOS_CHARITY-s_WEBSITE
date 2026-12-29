import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DonationsService } from './donations.service';
import { CreateDonationDto, UpdateDonationDto } from './dto/donation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('Donations')
@Controller('donations')
export class DonationsController {
  constructor(private readonly donationsService: DonationsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all donations' })
  findAll(
    @Query('projectId') projectId?: string,
    @Query('status') status?: string,
  ) {
    return this.donationsService.findAll(projectId, status);
  }

  @Public()
  @Get('total')
  @ApiOperation({ summary: 'Get total donations amount' })
  getTotalDonations(@Query('projectId') projectId?: string) {
    return this.donationsService.getTotalDonations(projectId);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get donation by ID' })
  findOne(@Param('id') id: string) {
    return this.donationsService.findOne(id);
  }

  @Public()
  @Post()
  @ApiOperation({ summary: 'Create a new donation' })
  create(@Body() createDto: CreateDonationDto) {
    return this.donationsService.create(createDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update donation status (admin only)' })
  update(@Param('id') id: string, @Body() updateDto: UpdateDonationDto) {
    return this.donationsService.update(id, updateDto);
  }
}