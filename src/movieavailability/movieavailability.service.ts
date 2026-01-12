import { Injectable } from '@nestjs/common';
import { CreateMovieAvailableDto } from './dto/create-movie-available.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MovieavailabilityService {

    constructor( private readonly prisma : PrismaService) {}
    
    async createMovieAvailability(data : CreateMovieAvailableDto) {

        const { movie_id, platform_id, region_id } = data;
       
        const[availMovie, availPlatform, availRegion] = await Promise.all([
            this.prisma.movies.findUnique({ where: { id: movie_id } }),
            this.prisma.platform.findUnique({ where: { id: platform_id } }),
            this.prisma.region.findUnique({ where: { id: region_id } }),
        ]);

        if(!availMovie){
            throw new Error('Movie with this ID does not exist');
        }

        if(!availPlatform){
            throw new Error('Platform with this ID does not exist');
        }

        if(!availRegion){
            throw new Error('Region with this ID does not exist');
        }
         
        return this.prisma.movieAvailability.create({
            data
        });
    }

    async findAllMovieAvailability() {
        return await this.prisma.movieAvailability.findMany();
    }

}
