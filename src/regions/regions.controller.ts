import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { CreateRegionDto } from './dto/create-region.dto';
import { RegionsService } from './regions.service';
import { JwtAuthGuard } from 'src/auth/auth.guards';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role} from "@prisma/client";

@Controller('regions')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.admin)
export class RegionsController {
    constructor(private readonly regionsService: RegionsService) { }

    @Post()
    createRegions(@Body() createRegionDto: CreateRegionDto) {
        return this.regionsService.createregion(createRegionDto);
    }

    @Get('all')
    getRegions() {
        return this.regionsService.getAllRegions();
    }

    @Get(':id')
    getRegionById(@Param('id',ParseIntPipe) id : number ) {

        return this.regionsService.getRegionById(id);
    }



}
