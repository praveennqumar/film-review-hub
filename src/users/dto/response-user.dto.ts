import { Expose } from 'class-transformer';
import { Role, UserStatus } from '@prisma/client';
export class ResponseUserDto {
  @Expose()
  id: number;

  @Expose()
  username: string;

  @Expose()
  email: string;

  @Expose()
  role: Role;

  @Expose()
  status: UserStatus;

  constructor(partial: Partial<ResponseUserDto>) {
    Object.assign(this, partial);
  }
}
