import { Body, Controller, Get, Post, Query, HttpException, HttpStatus, Ip, Headers, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../../../users/infrastructure/auth/jwt-auth.guard';
import { CreateReferralUseCase } from '../../application/CreateReferralUseCase';
import { ValidateReferralUseCase } from '../../application/ValidateReferralUseCase';
import { CreateReferralDto } from './dto/create-referral.dto';

@Controller('referrals')
export class ReferralController {
  constructor(
    private readonly createReferralUseCase: CreateReferralUseCase,
    private readonly validateReferralUseCase: ValidateReferralUseCase,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createReferral(
    @Request() req: { user: { email: string; userId: string } },
    @Body() createReferralDto: Omit<CreateReferralDto, 'referrerName' | 'referrerEmail'>,
    @Ip() ip: string,
    @Headers('user-agent') device: string,
  ) {
    try {
      // User data comes from the JWT payload attached to the request by the guard
      const user = req.user;
      await this.createReferralUseCase.execute(
        user.email, // Use authenticated user's email as referrerName for simplicity
        user.email,
        createReferralDto.referredEmail,
        ip,
        device,
      );
      return { message: 'Referral created successfully' };
    } catch (error: any) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('/validate')
  async validateReferral(
      @Query('token') token: string,
      @Ip() ip: string,
      @Headers('user-agent') device: string,
    ){
      if (!token) {
        throw new HttpException('Token is required', HttpStatus.BAD_REQUEST);
      }

      try {
        await this.validateReferralUseCase.execute(token, ip, device);
        return { message: 'Referral validated successfully' };
      } catch (error: any) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }
    }
}
