import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsString } from "class-validator";

export class LoginAuthDto {
  @IsString()
  @Transform(({ value }) => value.trim())
  @IsEmail()
  @ApiProperty({ default: "sevgilaqadirova@gmail.com" })
  email: string;

  @IsString()
  @Transform(({ value }) => value.trim())
  @ApiProperty({ default: "0000000" })
  password: string;
}
