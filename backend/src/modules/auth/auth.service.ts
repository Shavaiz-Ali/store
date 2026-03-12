import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) { }

  generateToken(payload: any) {
    return this.jwtService.sign(payload);
  }

  async validateUser(username: string, password: string) {
    if (username === 'admin' && password === 'password') {
      return { id: 1, username: 'admin', role: 'admin' };
    }
    return null;
  }
}