import { Injectable } from '@nestjs/common';
import { Referral } from "../../domain/entities/Referral";
import { AntiFraudService } from "../../domain/services/AntiFraudService";

@Injectable()
export class PlaceholderAntiFraudService implements AntiFraudService {
    async validateReferral(referral: Referral): Promise<boolean> {
        console.log(`Validating referral ${referral.id}...`);
        // Placeholder: all referrals are considered legit for now.
        return true;
    }
}
