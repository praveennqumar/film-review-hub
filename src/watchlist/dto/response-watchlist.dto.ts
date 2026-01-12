import { Expose } from 'class-transformer';
import { WatchlistStatus } from '@prisma/client';

export class ResponseWatchlistDto {
  @Expose()
  id: number;

  @Expose()
  user_id: number;

  @Expose()
  movie_id: number;

  @Expose()
  status: WatchlistStatus;

  constructor(partial: Partial<ResponseWatchlistDto>) {
    Object.assign(this, partial);
  }
}
