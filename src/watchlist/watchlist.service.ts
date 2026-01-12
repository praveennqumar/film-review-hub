import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateWatchlistDto } from './dto/create-watchlist.dto';
import { MOVIES_ERROR, WATCHLIST_ERROR } from 'src/common/Error/error_message';
import { GetWatchlistDto } from './dto/get-watchlist.dto';
import { ResponseWatchlistDto } from './dto/response-watchlist.dto';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';

@Injectable()
export class WatchlistService {
  constructor(private prisma: PrismaService) {}

  async addToWatchlist(
    movieId: number,
    userId: number,
    CreateWatchlistDto: CreateWatchlistDto,
  ): Promise<ResponseWatchlistDto> {
    const isMovieExists = await this.prisma.movies.findUnique({
      where: { id: movieId },
    });
    if (!isMovieExists) {
      throw new NotFoundException(MOVIES_ERROR.NOT_FOUND);
    }

    const existsMovieInWatchlist = await this.prisma.watchlist.findFirst({
      where: { movie_id: movieId, user_id: userId },
    });

    if (existsMovieInWatchlist) {
      throw new ConflictException(WATCHLIST_ERROR.ALREADY_EXISTS);
    }

    const watchlistEntry = await this.prisma.watchlist.create({
      data: {
        user_id: userId,
        movie_id: movieId,
        status: CreateWatchlistDto.status,
      },
    });

    const responseDto = plainToInstance(ResponseWatchlistDto, watchlistEntry, {
      excludeExtraneousValues: true,
    });

    return responseDto;
  }

  async getUserWatchlist(
    userId: number,
    query: GetWatchlistDto,
  ): Promise<PaginationResponseDto<ResponseWatchlistDto>> {
    const { page, limit, status, sortBy, sortOrder } = query;

    const skip = (page - 1) * limit;
    const where: any = { user_id: userId };
    if (status) {
      where.status = status;
    }
    const [watchlistEntries, totalCount] = await Promise.all([
      this.prisma.watchlist.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : undefined,
      }),
      this.prisma.watchlist.count({ where }),
    ]);

    const responseDtos = plainToInstance(
      ResponseWatchlistDto,
      watchlistEntries,
      {
        excludeExtraneousValues: true,
      },
    );

    return new PaginationResponseDto<ResponseWatchlistDto>({
      data: responseDtos,
      total: totalCount,
      page,
      size: limit,
      totalPages: Math.ceil(totalCount / limit),
    });
  }

  async deleteWatchlist(id: number, userId: number){
    const watchlistEntry = await this.prisma.watchlist.findFirst({
      where: { movie_id:id, user_id:userId},
    });

    if (!watchlistEntry || watchlistEntry.user_id !== userId) {
      throw new NotFoundException(WATCHLIST_ERROR.NOT_FOUND);
    }

    await this.prisma.watchlist.delete({
      where: { id: watchlistEntry.id },
    });
  }
}
