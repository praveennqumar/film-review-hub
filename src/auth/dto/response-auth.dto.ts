import { Expose } from "class-transformer";
export class ResponseAuthDto {
    @Expose()
    email: string;

    @Expose()
    id: number;

    @Expose()
    role: string;

    constructor(partial: Partial<ResponseAuthDto>) {
        Object.assign(this, partial);
    }
}