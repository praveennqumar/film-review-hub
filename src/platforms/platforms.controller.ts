import { Body, Controller, Get, Post } from '@nestjs/common';
import { PlatformsService } from './platforms.service';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { ResponsePlatformDto } from './dto/response-platform.dto';
@Controller('platforms')
export class PlatformsController {
    constructor(private readonly platformsService: PlatformsService) {}

    @Post()
    async createPlatform(@Body() createPlatformDto: CreatePlatformDto): Promise<ResponsePlatformDto> {
        return await this.platformsService.createPlatform(createPlatformDto);
    }

    @Get('all')
    async getAllPlatforms(): Promise<ResponsePlatformDto[]> {
       return await this.platformsService.getAllPlatforms();
    }   

}
