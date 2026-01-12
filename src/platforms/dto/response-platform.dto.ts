import { Expose } from "class-transformer";
export class ResponsePlatformDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  type: string;

  constructor(partial: Partial<ResponsePlatformDto>) {
    Object.assign(this, partial);
  }
}