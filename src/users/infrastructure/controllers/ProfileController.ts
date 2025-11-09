import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GetMyReferralsUseCase } from '../../../referrals/application/GetMyReferralsUseCase';
import { GetMyCouponsUseCase } from '../../../referrals/application/GetMyCouponsUseCase';

@Controller('profile')
export class ProfileController {
  constructor(
    private readonly getMyReferralsUseCase: GetMyReferralsUseCase,
    private readonly getMyCouponsUseCase: GetMyCouponsUseCase,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('referrals')
  async getMyReferrals(@Request() req: { user: { email: string } }) {
    return this.getMyReferralsUseCase.execute(req.user.email);
  }

  @UseGuards(JwtAuthGuard)
  @Get('coupons')
  async getMyCoupons(@Request() req: { user: { email: string } }) {
    return this.getMyCouponsUseCase.execute(req.user.email);
  }
}
