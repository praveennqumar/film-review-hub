import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewDto } from './dto/filter-review.dto';
import { REVIEW_ERROR, MOVIES_ERROR } from '../common/Error/error_message';
import { ResponseReviewDto } from './dto/response-review.dto';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async createReview(
    data: CreateReviewDto,
    userId: number,
  ): Promise<ResponseReviewDto> {
    const [existsMovieId, existsUserId] = await Promise.all([
      this.prisma.review.findFirst({
        where: { movie_id: data.movie_id },
      }),
      this.prisma.review.findFirst({
        where: { user_id: userId },
      }),
    ]);

    if (existsMovieId && existsUserId) {
      throw new ConflictException(REVIEW_ERROR.ALREADY_EXISTS);
    }

    const existsMovie = await this.prisma.movies.findFirst({
      where: { id: data.movie_id },
    });

    if (!existsMovie) {
      throw new NotFoundException(MOVIES_ERROR.NOT_FOUND);
    }

    const totalReviews = await this.prisma.review.count({
      where: { movie_id: data.movie_id },
    });

    const newAverageRating =
      (existsMovie.rating * totalReviews + data.rating) / (totalReviews + 1);

    await this.prisma.movies.update({
      where: { id: data.movie_id },
      data: { rating: newAverageRating },
    });

    const reveiwdata = await this.prisma.review.create({
      data: {
        ...data,
        user_id: userId,
      },
    });

    const responseDto = plainToInstance(ResponseReviewDto, reveiwdata, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async getReview(
    params: ReviewDto,
  ): Promise<PaginationResponseDto<ResponseReviewDto>> {
    const { page, limit, ratingfrom, user_id, sortBy, sortOrder } = params;

    const skips = (page - 1) * limit;

    const wheres: any = {};

    if (user_id) {
      wheres.user_id = user_id;
    }

    if (ratingfrom) {
      wheres.rating = { gte: ratingfrom };
    }

    const [reviews, total] = await Promise.all([
      this.prisma.review.findMany({
        skip: skips,
        take: limit,
        where: wheres,
        orderBy: sortBy ? { [sortBy]: sortOrder } : undefined,
      }),
      this.prisma.review.count({ where: wheres }),
    ]);

    const responseDtos = plainToInstance(ResponseReviewDto, reviews, {
      excludeExtraneousValues: true,
    });

    return new PaginationResponseDto<ResponseReviewDto>({
      data: responseDtos,
      total: total,
      page,
      size: limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async getReviewByMovieId(movie_id: number): Promise<ResponseReviewDto> {
    if (movie_id <= 0) {
      throw new NotFoundException(REVIEW_ERROR.NOT_VALID_ID);
    }
    const findreview = await this.prisma.review.findFirst({
      where: { movie_id: movie_id },
    });

    if (!findreview) {
      throw new NotFoundException(REVIEW_ERROR.NOT_FOUND);
    }

    const responseDto = plainToInstance(ResponseReviewDto, findreview, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async deletereview(id: number): Promise<ResponseReviewDto> {
    if (id <= 0) {
      throw new NotFoundException(REVIEW_ERROR.NOT_VALID_ID);
    }
    const existId = await this.prisma.review.findUnique({ where: { id } });
    if (!existId) {
      throw new NotFoundException(REVIEW_ERROR.NOT_FOUND);
    }
    const reveiws = await this.prisma.review.delete({ where: { id } });

    const responseDto = plainToInstance(ResponseReviewDto, reveiws, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }
}
