import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthPayloadDto } from './dto/auth.dto.js';
import { JwtService } from '@nestjs/jwt';

const fakeUsers = [
  {
    id: 1,
    name: 'Cooca',
    password: 'tepy15sep',
  },
  {
    id: 2,
    name: 'Mizu',
    password: 'mizu1234',
  },
];

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  validateUser({ username, password }: AuthPayloadDto) {
    const findUser = fakeUsers.find((user) => user.name === username);

    if (!findUser) return null;
    if (password === findUser.password) {
      const { password, ...user } = findUser;
      return this.jwtService.sign(user);
    }
  }
}
