import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { ResponsePlatformDto } from './dto/response-platform.dto';
import { plainToInstance } from 'class-transformer';
@Injectable()
export class PlatformsService {
    constructor(private readonly prisma:PrismaService) {}

    async createPlatform(data:CreatePlatformDto): Promise<ResponsePlatformDto> {
        const platforms = await this.prisma.platform.create({data});

        const responseDto = plainToInstance(ResponsePlatformDto, platforms, {
            excludeExtraneousValues: true,
        });
        return responseDto;
    }

    async getAllPlatforms(): Promise<ResponsePlatformDto[]> {
        const platforms =  await this.prisma.platform.findMany();

        const responseDto = plainToInstance(ResponsePlatformDto, platforms, {
            excludeExtraneousValues: true,
        });
        return responseDto;
    }
}
