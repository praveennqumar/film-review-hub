import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  UseGuards,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/auth.guards';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role} from "@prisma/client";
import { GetUsersDto } from './dto/get-users.dto';
import { UNAUTHORIZED_ERRORS } from 'src/common/Error/error_message';
import type { RequestWithUser } from '../common/interfaces/request-user.interface';
import { ResponseUserDto } from './dto/response-user.dto';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import { AppLogger } from 'src/logger/app.logger';
import { ApiBearerAuth, ApiForbiddenResponse, ApiOperation, ApiParam, ApiResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
@Controller('users')
@ApiTags('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly logger: AppLogger,
  ) {
    this.logger.setContext(UserController.name);
  }

  @Post()
  @Roles(Role.admin)
  @ApiBearerAuth('jwt-auth') 
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({
    status: 201,
    description: 'current User has been created',
    type: ResponseUserDto,
  })
  @ApiUnauthorizedResponse({ description: 'Unauthorized - invalid or missing token' })
  @ApiForbiddenResponse({ description: 'Forbidden - insufficient role' })
  async create(@Body() createUserDto: CreateUserDto): Promise<ResponseUserDto> {
    this.logger.log('create user request received', {
      action: 'create',
      dto: createUserDto,
    });
    const created = await this.userService.create(createUserDto);
    this.logger.log('user created', { action: 'create', userId: created.id });
    return created;
  }

  @Get('all')
  @Roles(Role.admin)
  @ApiBearerAuth('jwt-auth') 
  async findUserDetail(
    @Query() query: GetUsersDto,
  ): Promise<PaginationResponseDto<ResponseUserDto>> {
    return await this.userService.findUserDetails(query);
  }

  @Get(':id')
  @ApiBearerAuth('jwt-auth') 
  @ApiOperation({ summary: 'Get user by id', description: 'Returns a user by their numeric id. Admins or the user themself can access.' })
  @ApiParam({ name: 'id', description: 'Numeric id of the user', required: true, schema: { type: 'integer', example: 1 } })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: RequestWithUser,
  ): Promise<ResponseUserDto> {
    const userId = req.user.id;
    const userRole = req.user.role;
    return await this.userService.findOne(id, userId, userRole);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Req() req: RequestWithUser,
  ): Promise<ResponseUserDto> {
    if (req.user.id !== id && req.user.role !== 'admin') {
      throw new ForbiddenException(UNAUTHORIZED_ERRORS.UNAUTHORIZED_ACTION);
    }
    return await this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Roles(Role.admin)
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseUserDto> {
    return await this.userService.remove(id);
  }

}
