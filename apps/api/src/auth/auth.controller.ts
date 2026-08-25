import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { AuthGuard, AuthenticatedRequest } from './auth.guard';
import { AuthService } from './auth.service';
class RegisterDto { @IsEmail() email!: string; @IsString() @MinLength(8) password!: string; @IsString() @MaxLength(120) fullName!: string; @IsString() @MaxLength(120) organizationName!: string; }
class LoginDto { @IsEmail() email!: string; @IsString() password!: string; }
@Controller('auth')
export class AuthController { constructor(private readonly auth: AuthService) {} @Post('register') register(@Body() body: RegisterDto) { return this.auth.register(body); } @Post('login') login(@Body() body: LoginDto) { return this.auth.login(body.email, body.password); } @UseGuards(AuthGuard) @Get('me') me(@Req() request: AuthenticatedRequest) { return this.auth.me(request.user.id); } }
