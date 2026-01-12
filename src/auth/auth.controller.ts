import { Controller, Post, Body, Get, UseGuards, Req, Res} from '@nestjs/common';
import { AuthService } from './auth.service';
import { GoogleOauthGuard } from './oauth.guard';
import { ValidateDto } from './dto/validate-dto';
import express, { response } from 'express';

@Controller('api')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() validatedto: ValidateDto ,@Res() res : express.Response) {
    const user = await this.authService.validateUser(validatedto);
    const loginResult = await this.authService.login(user);

   res.cookie('access_token',loginResult.token,{
    httpOnly:true,
    secure:false,
    sameSite:'lax',
    maxAge: 15*60*1000,
   })

   return res.send({
    message : "login successfully"
   })
  }

  @Get('auth/google')
  @UseGuards(GoogleOauthGuard)
  async auth() {}

  @Get('auth/google/callback')
  @UseGuards(GoogleOauthGuard)
  async googleAuthRedirect(@Req() req) {
    return await this.authService.googleLogin(req);
  }
}
