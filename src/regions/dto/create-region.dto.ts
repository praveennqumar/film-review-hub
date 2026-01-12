import { IsNumber, IsString } from "class-validator";
export class CreateRegionDto {

    @IsString()
    name: string;

    @IsString()
    code: string;

}