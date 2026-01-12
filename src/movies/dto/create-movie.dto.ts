import { IsBoolean, IsInt, IsNumber, IsOptional, IsString } from "class-validator";
export class CreateMovieDto {
    @IsString()
    title:string;

    @IsString()
    @IsOptional()
    description?:string; 

    @IsString()
    @IsOptional()
    genre:string;
    
    @IsString()
    @IsOptional()
    language:string;

    @IsString()
    @IsOptional()
    director:string;

    @IsString()
    @IsOptional()
    cast?:string;

    @IsInt()
    release_year:number;

    @IsString()
    @IsOptional()
    poster_url:string;

    @IsNumber()
    @IsOptional()
    rating?:number;

    @IsBoolean()
    @IsOptional()
    approved:boolean;

}
