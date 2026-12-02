import { Module } from '@nestjs/common';
import { IcecreamsService } from './icecreams.service.js';
import { IcecreamsController } from './icecreams.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [IcecreamsController],
  providers: [IcecreamsService],
})
export class IcecreamsModule {}
