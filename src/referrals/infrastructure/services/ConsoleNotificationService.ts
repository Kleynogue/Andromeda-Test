import { Injectable } from '@nestjs/common';
import { SendEmailUseCase } from '../../../notifications/application/SendEmailUseCase';
import { NotificationService } from '../../domain/services/NotificationService';

@Injectable()
export class ConsoleNotificationService implements NotificationService {
  constructor(private readonly sendEmailUseCase: SendEmailUseCase) {}

  async sendReferralLink(email: string, validationLink: string): Promise<void> {
    const subject = 'You have been referred!';
    const body = `<h1>Someone referred you!</h1><p>Click this link to validate the referral and help your friend get a coupon: <a href="${validationLink}">${validationLink}</a></p>`;
    await this.sendEmailUseCase.execute(email, subject, body);
  }

  async sendCoupon(email: string, couponCode: string): Promise<void> {
    const subject = 'You have earned a coupon!';
    const body = `<h1>Congratulations!</h1><p>Your referral has been validated. Here is your coupon code: <strong>${couponCode}</strong></p>`;
    await this.sendEmailUseCase.execute(email, subject, body);
  }

  async sendFraudDetect(email: string, referralID: string): Promise<void> {
    const subject = 'Fraud detected!';
    const body = `<h1>Fraud detected!</h1><p>Some referral has been rejected for fraud. The referral's ID is: <strong>${referralID}</strong></p>`;
    await this.sendEmailUseCase.execute(email, subject, body);
  }
}
