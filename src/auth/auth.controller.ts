import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthPayloadDto } from './dto/auth.dto.js';
import { LocalGuard } from '../guards/local.guard.js';
import type { Request } from 'express';
import { JwtAuthGuard } from '../guards/jwt.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @UseGuards(LocalGuard)
  login(@Req() req: Request) {
    return req.user;
  }

  @Get('status')
  @UseGuards(JwtAuthGuard)
  status(@Req() req: Request) {
    console.log('inside auth controller status method');
    console.log(req.user);
    return req.user;
  }
}
