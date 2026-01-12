import { Expose, Type } from 'class-transformer';
export class PaginationResponseDto<T> {
  @Expose()
  @Type(() => Object)
  data: T[];
  
  @Expose()
  total: number;

  @Expose()
  page: number;

  @Expose()
  size: number;

  @Expose()
  totalPages: number;

  constructor(partial: Partial<PaginationResponseDto<T>>) {
    Object.assign(this, partial);
  }
}
