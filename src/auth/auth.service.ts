import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login-dto';
import { ValidateDto } from './dto/validate-dto';
import { GOOGLE_LOGIN_ERROR, USER_ERRORS } from '../common/Error/error_message';
import { plainToInstance } from 'class-transformer';
import { ResponseAuthDto } from './dto/response-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async validateUser(validatedto: ValidateDto): Promise<ResponseAuthDto> {
    const user = await this.prisma.user.findUnique({
      where: { email: validatedto.email },
    });

    if (!user) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }

    const isMatch = await bcrypt.compare(validatedto.password, user.password);

    if (!isMatch) {
      throw new NotFoundException(USER_ERRORS.NOT_MATCH);
    }

    const responseDto = plainToInstance(ResponseAuthDto, user, {
      excludeExtraneousValues: true,
    });

    return responseDto;
  }

  async login(logindto: LoginDto) {
    const payload = {
      email: logindto.email,
      id: logindto.id,
      role: logindto.role,
    };

    const token = await this.jwtService.signAsync(payload);

    const expirationTime = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await this.prisma.userLogin.create({
      data: {
        user_id: logindto.id,
        token,
        status: 'active',
        expiration_date: expirationTime,
      },
    });

    return {
      user_id: logindto.id,
      token,
      role: logindto.role,
    };
  }

  async googleLogin(req: any) {
    if (!req.user) {
      return GOOGLE_LOGIN_ERROR.NOT_FOUND;
    }

    const { email} = req.user;

    let user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email,
          username:email.split('@')[0],
          role: 'user',
          status: 'active',
        },
      });
    }

    const payload = { username: user.username, sub: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    const existingLogin = await this.prisma.userLogin.findFirst({
      where: { user_id: user.id, status: 'active' },
    });

    if (existingLogin) {
      return existingLogin;
    }

    await this.prisma.userLogin.create({
      data: {
        user_id: user.id,
        token,
        status: 'active',
        expiration_date: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    return {
      user_id: user.id,
      token,
      status: user.status,
      expiration_date: new Date(Date.now() + 60 * 60 * 1000),
    };
  }
}
