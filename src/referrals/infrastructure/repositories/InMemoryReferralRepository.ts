import { Injectable } from '@nestjs/common';
import { Referral } from "../../domain/entities/Referral";
import { ReferralRepository } from "../../domain/repositories/ReferralRepository";

@Injectable()
export class InMemoryReferralRepository implements ReferralRepository {
    private referrals = new Map<string, Referral>();

    async save(referral: Referral): Promise<void> {
        console.log(`[DB SIMULATION] Writing to 'referrals' table. IP: ${referral.referrerIp}, Device: ${referral.referrerDevice}`, referral);
        this.referrals.set(referral.id, referral);
    }

    async findByToken(token: string): Promise<Referral | null> {
        for (const referral of this.referrals.values()) {
            if (referral.validationToken === token) {
                return referral;
            }
        }
        return null;
    }

    async findById(id: string): Promise<Referral | null> {
        return this.referrals.get(id) || null;
    }

    // Helper for simulation
    async findAll(): Promise<Map<string, Referral>> {
        return this.referrals;
    }

    async findByReferredEmail(email: string): Promise<Referral | null> {
        for (const referral of this.referrals.values()) {
            if (referral.referredEmail === email) {
                return referral;
            }
        }
        return null;
    }
}
