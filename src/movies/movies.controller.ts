import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { MoviesService } from './movies.service';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { JwtAuthGuard } from '../auth/auth.guards.js';
import { Roles } from '../auth/decorators/role.decorator.js';
import { Role} from "@prisma/client";
import { FilterMovieDto } from './dto/filter-movie.dto.js';
import type { RequestWithUser } from 'src/common/interfaces/request-user.interface.js';
import { ResponseMovieDto } from './dto/response-movie.dto.js';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto.js';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.admin)
  async createMovie(
    @Body() moviedto: CreateMovieDto,
    @Req() req: RequestWithUser,
  ): Promise<ResponseMovieDto> {
    const userId = req.user.id;
    return await this.moviesService.createMovie(moviedto, userId);
  }

  @Get('all')
  async getAllMovies(): Promise<ResponseMovieDto[]> {
    return await this.moviesService.findAllMovies();
  }

  @Get('details')
  async getPaginatedMovies(
    @Query() query: FilterMovieDto,
  ): Promise<PaginationResponseDto<ResponseMovieDto>> {
    return await this.moviesService.findMoviesPaginated(query);
  }

  @Get(':id')
  async getMovieById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseMovieDto> {
    return await this.moviesService.findMovieById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.admin)
  async updateMovie(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseMovieDto> {
    return await this.moviesService.approve_movie(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.admin)
  async deleteMovie(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseMovieDto> {
    return await this.moviesService.deleteMovie(id);
  }
}
