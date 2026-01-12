import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Role, UserStatus } from '@prisma/client';
export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    username?: string;

    @IsOptional()
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(255)
    email?: string;

    @IsOptional()
    @IsEnum(Role)
    role?: Role;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    password?: string;

    @IsOptional()
    @IsEnum(UserStatus)
    status?: UserStatus;
}
