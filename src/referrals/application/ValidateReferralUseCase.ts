import { Inject, Injectable } from '@nestjs/common';
import { ReferralRepository } from "../domain/repositories/ReferralRepository";
import { CouponRepository } from "../domain/repositories/CouponRepository";
import { AntiFraudService } from "../domain/services/AntiFraudService";
import { NotificationService } from "../domain/services/NotificationService";
import { Coupon } from "../domain/entities/Coupon";
import { Referral } from "../domain/entities/Referral";
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ValidateReferralUseCase {
    constructor(
        @Inject('ReferralRepository') private readonly referralRepository: ReferralRepository,
        @Inject('CouponRepository') private readonly couponRepository: CouponRepository,
        @Inject('AntiFraudService') private readonly antiFraudService: AntiFraudService,
        @Inject('NotificationService') private readonly notificationService: NotificationService
    ) {}

    async execute(validationToken: string, ip: string, device: string): Promise<void> {
        const referral = await this.referralRepository.findByToken(validationToken);

        if (!referral) {
            throw new Error('Invalid referral token.');
        }

        if (referral.status !== 'pending') {
            throw new Error('Referral token already processed.');
        }

        const isLegit = await this.antiFraudService.validateReferral(referral, ip, device);

        if (!isLegit) {
                const updatedReferral = new Referral(referral.id, referral.referrerName, referral.referrerEmail, referral.referredEmail, 'rejected', referral.validationToken, referral.createdAt, referral.referrerIp, referral.referrerDevice, referral.referredUserId);
            await this.referralRepository.save(updatedReferral);
            throw new Error(`[Anti-Fraud] Referral rejected. ID: ${referral.id}`);
        }

        // The referral is now considered validated, but the coupon is only granted when the referred user signs up.
        const updatedReferral = new Referral(referral.id, referral.referrerName, referral.referrerEmail, referral.referredEmail, 'validated', referral.validationToken, referral.createdAt, referral.referrerIp, referral.referrerDevice, referral.referredUserId);
        await this.referralRepository.save(updatedReferral);
    }
}
