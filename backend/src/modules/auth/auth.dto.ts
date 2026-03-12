import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString()
  name: string;
  @IsString()
  email: string;
  @IsString()
  @MinLength(4)
  password: string;
}

export class RegisterDto {
  @IsString()
  name: string;
  @IsString()
  email: string;
  @IsString()
  @MinLength(4)
  password: string;
}
