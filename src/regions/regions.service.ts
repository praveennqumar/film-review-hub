import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRegionDto } from './dto/create-region.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ResponseRegionDto } from './dto/response-region.dto';
import { plainToInstance } from 'class-transformer';
import { REGIONS_ERROR } from 'src/common/Error/error_message';

@Injectable()
export class RegionsService {
  
    constructor( private readonly prisma :PrismaService) {}

    async createregion(data : CreateRegionDto): Promise<ResponseRegionDto> {
        const regions = await this.prisma.region.create({data});

        const responseDto = plainToInstance(ResponseRegionDto, regions, {
            excludeExtraneousValues: true,
          });
          return responseDto;
    }  
    
    async getAllRegions(): Promise<ResponseRegionDto[]> {
        const regions = await this.prisma.region.findMany();

        const responseDto = plainToInstance(ResponseRegionDto, regions, {
            excludeExtraneousValues: true,
          });
          return responseDto;
    }

    async getRegionById(id : number): Promise<ResponseRegionDto> {
        if (id <= 0) {
            throw new NotFoundException(REGIONS_ERROR.NOT_FOUND);
        }
        const regions = await this.prisma.region.findUnique({
            where: { id }
        });

        const responseDto = plainToInstance(ResponseRegionDto, regions, {
            excludeExtraneousValues: true,
          });
          return responseDto;
    }
}
