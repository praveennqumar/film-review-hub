import { IsEmail, IsNumber, IsString} from "class-validator";
export class LoginDto {

    @IsEmail()
    email: string;

    @IsString()
    role: string;
    
    @IsNumber()
    id: number;
}
