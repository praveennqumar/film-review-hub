import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import {
  USER_ERRORS,
  UNAUTHORIZED_ERRORS,
  USERS,
} from '../common/Error/error_message';
import { GetUsersDto } from './dto/get-users.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import { Role, UserStatus } from '@prisma/client';
@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<ResponseUserDto> {
    const { email, password } = data;
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException(USER_ERRORS.ALREADY_EXISTS);
    }

    const create_salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, create_salt);
    data.password = hashedPassword;

    const created_user = await this.prisma.user.create({ data });

    const responseDto = plainToInstance(ResponseUserDto, created_user, {
      excludeExtraneousValues: true,
    });

    return responseDto;
  }

  async findUserDetails(
    query: GetUsersDto,
  ): Promise<PaginationResponseDto<ResponseUserDto>> {
    const { page, limit, UserStatus, search, sortBy, sortOrder, role } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (UserStatus) {
      where.status = UserStatus;
    }
    if (role) {
      where.role = role;
    }
    if (search) {
      where.OR = [
        { username: { contains: search } },
        { email: { contains: search } },
      ];
    }
    const [users, totalCount] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : undefined,
      }),
      this.prisma.user.count({ where }),
    ]);
    const responseDtos = plainToInstance(ResponseUserDto, users, {
      excludeExtraneousValues: true,
    });

    return new PaginationResponseDto<ResponseUserDto>({
      data: responseDtos,
      total: totalCount,
      page,
      size: limit,
      totalPages: Math.ceil(totalCount / limit),
    });
  }
  async findOne(
    id: number,
    userId: number,
    userRole: string,
  ): Promise<ResponseUserDto> {
    if (id <= 0) {
      throw new NotFoundException(USER_ERRORS.NOT_VALID_ID);
    }
    const user_id = await this.prisma.user.findUnique({ where: { id } });
    if (!user_id) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }
    if (id !== userId && userRole !== Role.admin) {
      throw new UnauthorizedException(UNAUTHORIZED_ERRORS.UNAUTHORIZED_ACTION);
    }
    const responseDto = plainToInstance(ResponseUserDto, user_id, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async update(id: number, data: UpdateUserDto): Promise<ResponseUserDto> {
    if (id <= 0) {
      throw new NotFoundException(USER_ERRORS.NOT_VALID_ID);
    }
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }
    if (user.status === UserStatus.suspended) {
      throw new ForbiddenException(USER_ERRORS.NOT_ACTIVE);
    }

    if (data.password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(data.password, salt);
      data.password = hashedPassword;
    }

    await this.prisma.userActivityLog.create({
      data: {
        user_id: user.id,
        action_type: USERS.ACTION_UPDATE,
        description: `user ${user.username} profile has been updated to ${JSON.stringify(data)}`,
      },
    });
    const users = await this.prisma.user.update({ where: { id }, data });
    const responseDto = plainToInstance(ResponseUserDto, users, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }

  async remove(id: number): Promise<ResponseUserDto> {
    if (id <= 0) {
      throw new NotFoundException(USER_ERRORS.NOT_VALID_ID);
    }
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }
    if (user.status === UserStatus.suspended) {
      throw new ForbiddenException(USER_ERRORS.NOT_ACTIVE);
    }

    await this.prisma.userActivityLog.create({
      data: {
        user_id: user.id,
        action_type: USERS.ACTION_SUSPEND,
        description: `user ${user.username} profile has been suspended`,
      },
    });

    const users = await this.prisma.user.update({
      where: { id },
      data: { status: UserStatus.suspended },
    });

    const responseDto = plainToInstance(ResponseUserDto, users, {
      excludeExtraneousValues: true,
    });
    return responseDto;
  }
}
