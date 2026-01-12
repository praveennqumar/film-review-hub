import { IsEnum, IsString } from "class-validator";
import {PlatformType} from "@prisma/client";
export class CreatePlatformDto {

    @IsString()
    name: string;

    @IsEnum(PlatformType)
    type: PlatformType;

}   