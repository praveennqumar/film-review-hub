import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { FilterMovieDto } from './dto/filter-movie.dto';
import { MOVIES_ERROR } from '../common/Error/error_message';
import { ResponseMovieDto } from './dto/response-movie.dto';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
@Injectable()
export class MoviesService {
  constructor(private readonly prisma: PrismaService) {}

  async createMovie(
    data: CreateMovieDto,
    userId: number,
  ): Promise<ResponseMovieDto> {
    const findwithTitle = await this.prisma.movies.findUnique({
      where: {
        title: data.title,
      },
    });
    if (findwithTitle) {
      throw new ConflictException(MOVIES_ERROR.ALREADY_EXISTS);
    }
    const movie = await this.prisma.movies.create({
      data: { ...data, created_by: userId },
    });

    const responseDto = plainToInstance(ResponseMovieDto, movie, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async findAllMovies(): Promise<ResponseMovieDto[]> {
    const movies = await this.prisma.movies.findMany();
    const responseDto = plainToInstance(ResponseMovieDto, movies, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async findMovieById(id: number): Promise<ResponseMovieDto> {
    if (id <= 0) {
      throw new NotFoundException(MOVIES_ERROR.NOT_VALID_ID);
    }
    const data = await this.prisma.movies.findUnique({
      where: { id },
    });
    if (!data) {
      throw new NotFoundException(MOVIES_ERROR.NOT_FOUND);
    }

    const responseDto = plainToInstance(ResponseMovieDto, data, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async findMoviesPaginated(
    params: FilterMovieDto,
  ): Promise<PaginationResponseDto<ResponseMovieDto>> {
    const { page, limit, title, genre, sortBy, sortOrder } = params;

    const skips = limit * (page - 1);

    const wheres: any = {};

    if (title) {
      wheres.title = { contains: title };
    }

    if (genre) {
      wheres.genre = { contains: genre };
    }

    const [movies, total] = await Promise.all([
      this.prisma.movies.findMany({
        where: wheres,
        skip: skips,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : undefined,
      }),

      this.prisma.movies.count({ where: wheres }),
    ]);

    const responseDto = plainToInstance(ResponseMovieDto, movies, {
      excludeExtraneousValues: true,
    });

    return new PaginationResponseDto<ResponseMovieDto>({
      data: responseDto,
      total,
      page,
      size: limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async approve_movie(id: number): Promise<ResponseMovieDto> {
    if (id <= 0) {
      throw new NotFoundException(MOVIES_ERROR.NOT_VALID_ID);
    }
    const existId = await this.prisma.movies.findUnique({ where: { id } });
    if (!existId) {
      throw new NotFoundException(MOVIES_ERROR.NOT_FOUND);
    }

    const movies = await this.prisma.movies.update({
      where: { id },
      data: { approved: true },
    });

    const responseDto = plainToInstance(ResponseMovieDto, movies, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async deleteMovie(id: number): Promise<ResponseMovieDto> {
    if (id <= 0) {
      throw new NotFoundException(MOVIES_ERROR.NOT_VALID_ID);
    }
    const existId = await this.prisma.movies.findUnique({ where: { id } });
    if (!existId) {
      throw new NotFoundException(MOVIES_ERROR.NOT_FOUND);
    }

    const movies = await this.prisma.movies.delete({ where: { id } });

    const responseDto = plainToInstance(ResponseMovieDto, movies, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }
}
