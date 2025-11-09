import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../domain/entities/User';
import { UserRepository } from '../domain/repositories/UserRepository';
import { PasswordService } from '../domain/services/PasswordService';
import { SendEmailUseCase } from '../../notifications/application/SendEmailUseCase';
import { ReferralRepository } from '../../referrals/domain/repositories/ReferralRepository';
import { CouponRepository } from '../../referrals/domain/repositories/CouponRepository';
import { NotificationService } from '../../referrals/domain/services/NotificationService';
import { Referral } from '../../referrals/domain/entities/Referral';
import { Coupon } from '../../referrals/domain/entities/Coupon';

@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject('UserRepository') private readonly userRepository: UserRepository,
    @Inject('PasswordService') private readonly passwordService: PasswordService,
    private readonly sendEmailUseCase: SendEmailUseCase,
    @Inject('ReferralRepository') private readonly referralRepository: ReferralRepository,
    @Inject('CouponRepository') private readonly couponRepository: CouponRepository,
    @Inject('NotificationService') private readonly notificationService: NotificationService,
  ) {}

  async execute(email: string, password: string): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists.');
    }

    const passwordHash = await this.passwordService.hash(password);
    const user = new User(uuidv4(), email, passwordHash, new Date());

    await this.userRepository.save(user);

    await this.checkAndProcessReferral(user);

    // Send welcome email
    const subject = 'Welcome to Our Platform!';
    const body = `<h1>Hi ${user.email},</h1><p>Thank you for registering. We are excited to have you!</p>`;
    await this.sendEmailUseCase.execute(user.email, subject, body);

    return user;
  }

  private async checkAndProcessReferral(newUser: User): Promise<void> {
    const referral = await this.referralRepository.findByReferredEmail(newUser.email);

    if (referral && referral.status === 'validated') {
      // 1. Generate coupon for the original referrer
      const couponCode = `CUPON-${uuidv4().toUpperCase().slice(0, 8)}`;
      const coupon = new Coupon(
        uuidv4(),
        couponCode,
        referral.referrerEmail,
        false,
        new Date(),
      );
      await this.couponRepository.save(coupon);

      // 2. Notify the original referrer about their new coupon
      await this.notificationService.sendCoupon(referral.referrerEmail, coupon.code);

      // 3. Update the referral status to 'completed'
      const completedReferral = new Referral(
        referral.id,
        referral.referrerName,
        referral.referrerEmail,
        referral.referredEmail,
        'completed',
        referral.validationToken,
        referral.createdAt,
        referral.referrerIp,
        referral.referrerDevice,
        newUser.id,
      );
      await this.referralRepository.save(completedReferral);
    }
  }
}
