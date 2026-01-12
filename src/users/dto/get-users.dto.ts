import { Type } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  Max,
} from 'class-validator';
import { Role, UserStatus } from '@prisma/client';
import { SORT_BY, SORT_ORDER } from 'src/common/constants/constant-keys';
import { ERROR_MESSAGE } from 'src/common/Error/error_message';
export class GetUsersDto {
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(1000, {message : ERROR_MESSAGE.PAGE_SIZE})
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max (100, {message : ERROR_MESSAGE.PAGE_LIMIT})
  limit: number = 10;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  @IsEnum(UserStatus)
  UserStatus?: UserStatus;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  @IsIn(SORT_ORDER)
  sortOrder?: 'asc' | 'desc';

  @IsOptional()
  @IsString()
  @IsIn(SORT_BY)
  sortBy?: 'created_at';
}
