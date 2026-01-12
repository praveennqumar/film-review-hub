import { Expose } from "class-transformer";
export class ResponseReviewDto {
  @Expose()
  movie_id: number;

  @Expose()
  user_id: number;

  @Expose()
  rating: number;

  @Expose()
  comment?: string | null;

  constructor(partial: Partial<ResponseReviewDto>) {
    Object.assign(this, partial);
  }
}
