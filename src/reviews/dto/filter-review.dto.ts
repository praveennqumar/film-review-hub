import { Type } from "class-transformer";
import { IsIn, IsNumber, IsOptional, Max } from "class-validator";
import { SORT_BY_REVIEW, SORT_ORDER } from "src/common/constants/constant-keys";
import { ERROR_MESSAGE } from "src/common/Error/error_message";
export class ReviewDto {
    @Type(() => Number)
    @IsNumber()
    @IsOptional()
    @Max(1000, {message : ERROR_MESSAGE.PAGE_SIZE})
    page: number = 1;

    @Type(() => Number)
    @IsNumber()
    @IsOptional()
    @Max (100, {message : ERROR_MESSAGE.PAGE_LIMIT})
    limit: number = 10;

    @Type(() => Number)
    @IsNumber()
    @IsOptional()
    ratingfrom: number;

    @Type(() => Number)
    @IsNumber()
    @IsOptional()
    user_id: number;

    @IsOptional()
    @IsIn(SORT_BY_REVIEW)
    sortBy?: 'created_at' | 'rating';
    
    @IsOptional()
    @IsIn(SORT_ORDER)
    sortOrder?:'desc'|'asc';


}