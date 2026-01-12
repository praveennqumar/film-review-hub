import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { JwtAuthGuard } from '../auth/auth.guards.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Role} from "@prisma/client";
import { Roles } from 'src/auth/decorators/role.decorator';
import { ReviewDto } from './dto/filter-review.dto';
import type { RequestWithUser } from 'src/common/interfaces/request-user.interface';
import { ResponseReviewDto } from './dto/response-review.dto';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.user)
  async createReview(
    @Body() createReviewDto: CreateReviewDto,
    @Req() req: RequestWithUser,
  ): Promise<ResponseReviewDto>{
    const userId = req.user.id;
    return await this.reviewsService.createReview(createReviewDto, userId);
  }

  @Get('movie')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.user, Role.admin)
  async getReveiw(@Query() query: ReviewDto): Promise<PaginationResponseDto<ResponseReviewDto>> {
    return await this.reviewsService.getReview(query);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.admin)
  async getreviewbymovieid(@Param('id', ParseIntPipe) id: number): Promise<ResponseReviewDto> {
    return await this.reviewsService.getReviewByMovieId(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.admin)
  async deletereview(@Param('id', ParseIntPipe) id: number): Promise<ResponseReviewDto> {
    return await this.reviewsService.deletereview(id);
  }
}
