import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt from 'bcrypt';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register({ name, email, password }: RegisterDto) {
    const hashed = await bcrypt.hash(password, 10);

    try {
      const user = await this.prisma.user.create({
        data: { name, email, password: hashed },
        select: { id: true, name: true, email: true, createdAt: true },
      });

      const accessToken = await this.jwtService.signAsync({ sub: user.id });
      return { accessToken, user };
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        throw new ConflictException('Email already registered');
      }
      throw err;
    }
  }

  async login({ email, password }: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    const isMatch = user && (await bcrypt.compare(password, user.password));

    if (!user || !isMatch)
      throw new UnauthorizedException('Invalid email or password');

    const accessToken = await this.jwtService.signAsync({ sub: user.id });

    const { password: _hash, ...safeUser } = user;
    /* 
      password: _hash -> not used, so it never gets returned
      ...safeUser -> rest of the info in user
    */
    return { accessToken, user: safeUser };
  }
}
