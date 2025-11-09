import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateReferralDto {
  @IsString()
  @IsNotEmpty()
  referrerName!: string;

  @IsEmail()
  @IsNotEmpty()
  referrerEmail!: string;

  @IsEmail()
  @IsNotEmpty()
  referredEmail!: string;
}
