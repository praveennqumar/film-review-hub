import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from "class-validator";
import { SORT_BY_MOVIE, SORT_ORDER } from "src/common/constants/constant-keys";
import { ERROR_MESSAGE } from "src/common/Error/error_message";
export class FilterMovieDto{
    @Type(()=>Number)
    @IsInt()
    @IsOptional()   
    @Min(1)
    @Max(1000, {message : ERROR_MESSAGE.PAGE_SIZE})
    page:number=1;
    
    @Type(()=>Number)
    @IsInt()
    @IsOptional()
    @Min(1)
    @Max (100, {message : ERROR_MESSAGE.PAGE_LIMIT})
    limit:number=10;

    @IsString()
    @IsOptional()
    genre?:string

    @IsOptional()
    @IsString()
    title?:string;

    @IsOptional()
    @IsIn(SORT_BY_MOVIE)
    sortBy?: 'title' | 'release_year'| 'rating';

    @IsOptional()
    @IsIn(SORT_ORDER)
    sortOrder?: 'asc' | 'desc';
}