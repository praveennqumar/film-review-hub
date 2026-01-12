import { Expose } from "class-transformer";
export class ResponseRegionDto {
    @Expose()
    id: number;

    @Expose()
    name: string;

    @Expose()
    code: string;

    constructor(partial: Partial<ResponseRegionDto>) {
        Object.assign(this, partial);
    }
}