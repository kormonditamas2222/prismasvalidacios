import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IcecreamsService } from './icecreams.service.js';
import { CreateIcecreamDto } from './dto/create-icecream.dto.js';
import { UpdateIcecreamDto } from './dto/update-icecream.dto.js';

@Controller('icecreams')
export class IcecreamsController {
  constructor(private readonly icecreamsService: IcecreamsService) {}

  @Post()
  create(@Body() createIcecreamDto: CreateIcecreamDto) {
    return this.icecreamsService.create(createIcecreamDto);
  }

  @Get()
  findAll() {
    return this.icecreamsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.icecreamsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIcecreamDto: UpdateIcecreamDto) {
    return this.icecreamsService.update(+id, updateIcecreamDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.icecreamsService.remove(+id);
  }
}
