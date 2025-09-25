import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { SupportService } from './support.service';
import { CreateSupportDto } from './dto/create-support.dto';
import { UpdateSupportDto } from './dto/update-support.dto';

@Controller('support-requests')
export class SupportController {
  constructor(private readonly service: SupportService) {}

  @Post()
  create(@Body() body: CreateSupportDto) {
    return this.service.create(body);
  }

  @Get()
  list(@Query('userId') userId: string) {
    return this.service.listByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateSupportDto) {
    return this.service.update(id, body);
  }
}


