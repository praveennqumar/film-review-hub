import { IsEnum, IsNumber } from "class-validator";
import { AvailabilityType } from "@prisma/client";
export class CreateMovieAvailableDto {
    @IsNumber()
    movie_id: number;

    @IsNumber()
    platform_id: number;

    @IsNumber()
    region_id: number;

    @IsEnum(AvailabilityType)
    availability_type: AvailabilityType;
}