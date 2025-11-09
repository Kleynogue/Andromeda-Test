import { Inject, Injectable } from '@nestjs/common';
import { Referral } from "../domain/entities/Referral";
import { ReferralRepository } from "../domain/repositories/ReferralRepository";
import { NotificationService } from "../domain/services/NotificationService";
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateReferralUseCase {

    private readonly appURL = process.env.APP_URL;

    constructor(
        @Inject('ReferralRepository') private readonly referralRepository: ReferralRepository,
        @Inject('NotificationService') private readonly notificationService: NotificationService    ) {}

    async execute(referrerName: string, referrerEmail: string, referredEmail: string, referrerIp: string, referrerDevice: string): Promise<void> {

        if(referrerEmail === referredEmail){
            throw new Error('Referrer and referred emails cannot be the same.');
        }


        const validationToken = uuidv4();
        const referral = new Referral(
            uuidv4(),
            referrerName,
            referrerEmail,
            referredEmail,
            'pending',
            validationToken,
            new Date(),
            referrerIp,
            referrerDevice,
            undefined
        );

        await this.referralRepository.save(referral);

        // In a real application, the base URL should come from configuration
        const validationLink = `${this.appURL}/referrals/validate?token=${validationToken}`;
        await this.notificationService.sendReferralLink(referredEmail, validationLink);
    }
}
