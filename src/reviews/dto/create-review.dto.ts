import { IsNumber, Min ,Max, IsInt} from "class-validator";
export class CreateReviewDto {

   @IsInt()
   movie_id:number;

   @IsNumber()
   @Min(1)
   @Max(10)
   rating:number;

}