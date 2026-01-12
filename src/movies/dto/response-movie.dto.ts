import { Expose, Type } from 'class-transformer';
export class ResponseMovieDto {
  @Expose()
  id: number;

  @Expose()
  title: string;

  @Expose()
  description?: string | null;

  @Expose()
  @Type(() => Date)
  release_year: Date;

  @Expose()
  genre?: string | null;

  @Expose()
  rating?: number | null;

  constructor(partial: Partial<ResponseMovieDto>) {
    Object.assign(this, partial);
  }
}
