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
import { JwtAuthGuard } from 'src/auth/auth.guards';
import { WatchlistService } from './watchlist.service';
import type { RequestWithUser } from 'src/common/interfaces/request-user.interface';
import { CreateWatchlistDto } from './dto/create-watchlist.dto';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role} from "@prisma/client";
import { GetWatchlistDto } from './dto/get-watchlist.dto';

@Controller('watchlist')
@UseGuards(JwtAuthGuard)
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @Post(':movie_id')
  @Roles(Role.user)
  async addToWatchlist(
    @Param('movie_id', ParseIntPipe) movieId: number,
    @Body() watchlistDto: CreateWatchlistDto,
    @Req() req: RequestWithUser,
  ) {
    const userId = req.user.id;
    return await this.watchlistService.addToWatchlist(
      movieId,
      userId,
      watchlistDto,
    );
  }

  @Get()
  async getUserWatchlist(
    @Req() req: RequestWithUser,
    @Query() query: GetWatchlistDto,
  ) {
    const userId = req.user.id;
    return await this.watchlistService.getUserWatchlist(userId, query);
  }

  @Delete(':id')
  @Roles(Role.user)
  async deleteWatchlist(@Req() req: RequestWithUser, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user.id;
    return await this.watchlistService.deleteWatchlist(id, userId);
  }

}
