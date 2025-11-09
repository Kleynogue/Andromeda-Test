import { Inject, Injectable } from '@nestjs/common';
import { FindUserByEmailUseCase } from '../../../users/application/FindUserByEmailUseCase';
import { Referral } from '../../domain/entities/Referral';
import { AntiFraudService } from '../../domain/services/AntiFraudService';
import { NotificationService } from '../../domain/services/NotificationService';

@Injectable()
export class AntiFraudServiceImpl implements AntiFraudService {

  private readonly internalTeam = process.env.INTERNAL_TEAM_EMAIL;

  constructor(
    private readonly findUserByEmailUseCase: FindUserByEmailUseCase,
    @Inject('NotificationService') private readonly notificationService: NotificationService,
  ) {}

  async validateReferral(
    referral: Referral,
    ip: string,
    device: string,
  ): Promise<boolean> {

    // Rule 1: Referrer and referred cannot be using the same device and IP
    if (device === referral.referrerDevice && ip === referral.referrerIp) {
      console.log(`[Anti-Fraud] Rejected: Referrer and referred have same IP and device. Referral ID: ${referral.id}`);
      this.notificationService.sendFraudDetect(this.internalTeam!, referral.id);
      return false;
    }

    // Rule 2: The referred email cannot already belong to an existing user
    const existingUser = await this.findUserByEmailUseCase.execute(referral.referredEmail);
    if (existingUser) {
        console.log(`[Anti-Fraud] Rejected: Referred email already exists as a user. Referral ID: ${referral.id}`);
        this.notificationService.sendFraudDetect(this.internalTeam!, referral.id);
        return false;
    }


    console.log(`[Anti-Fraud] Referral validated successfully. Referral ID: ${referral.id}`);
    return true;
  }
}
