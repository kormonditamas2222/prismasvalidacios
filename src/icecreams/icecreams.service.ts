import { Injectable } from '@nestjs/common';
import { CreateIcecreamDto } from './dto/create-icecream.dto.js';
import { UpdateIcecreamDto } from './dto/update-icecream.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class IcecreamsService {
  constructor(private readonly db: PrismaService) {}
  create(createIcecreamDto: CreateIcecreamDto) {
    return this.db.iceCream.create({data: createIcecreamDto});
  }

  findAll() {
    return `This action returns all icecreams`;
  }

  findOne(id: number) {
    return `This action returns a #${id} icecream`;
  }

  update(id: number, updateIcecreamDto: UpdateIcecreamDto) {
    return `This action updates a #${id} icecream`;
  }

  remove(id: number) {
    return `This action removes a #${id} icecream`;
  }
}
