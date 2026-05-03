import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail()
  username: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  password: string;
}