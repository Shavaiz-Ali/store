import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private prismaService: PrismaService,
  ) { }

  generateToken(payload: any) {
    return this.jwtService.sign(payload);
  }

  async registerUser(registerDto: RegisterDto) {
    const { name, email, password } = registerDto;
    const isUserExist = await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });
    if (isUserExist) {
      throw new UnauthorizedException('User already exists');
    }
    const user = await this.prismaService.user.create({
      data: {
        name,
        email,
        password,
      },
    });
    return user;
  }
}