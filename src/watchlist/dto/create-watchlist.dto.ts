import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { WatchlistStatus } from '@prisma/client';
export class CreateWatchlistDto {
  @IsOptional()
  @IsEnum(WatchlistStatus)
  status: WatchlistStatus;
}
