import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { MovieavailabilityService } from './movieavailability.service';
import { JwtAuthGuard } from 'src/auth/auth.guards';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Role} from "@prisma/client";
import { Roles } from 'src/auth/decorators/role.decorator';
import { CreateMovieAvailableDto } from './dto/create-movie-available.dto';
@Controller('movieavailability')
export class MovieavailabilityController {
    constructor(private readonly movieAvailable : MovieavailabilityService) {}

    @Post()
    @UseGuards(JwtAuthGuard,RolesGuard)
    @Roles(Role.admin)
    createMovieAvailability(@Body() createMovieAvailableDto: CreateMovieAvailableDto) {
        return this.movieAvailable.createMovieAvailability(createMovieAvailableDto);
    }

    @Get('all')
    findAllMovieAvailability() {
        return this.movieAvailable.findAllMovieAvailability();
    }
}
