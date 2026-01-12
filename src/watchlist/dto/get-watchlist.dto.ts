import { Type } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ERROR_MESSAGE } from 'src/common/Error/error_message';
import { WatchlistStatus } from '@prisma/client';
import { SORT_BY, SORT_ORDER } from 'src/common/constants/constant-keys';

export class GetWatchlistDto {
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(1000, { message: ERROR_MESSAGE.PAGE_SIZE })
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(100, { message: ERROR_MESSAGE.PAGE_LIMIT })
  limit: number = 10;

  @IsOptional()
  @IsEnum(WatchlistStatus)
  status?: WatchlistStatus;

  @IsOptional()
  @IsString()
  @IsIn(SORT_ORDER)
  sortOrder?: 'asc' | 'desc';

  @IsOptional()
  @IsString()
  @IsIn(SORT_BY)
  sortBy?: 'created_at';
}
