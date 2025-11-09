import { Referral } from '../entities/Referral';

export interface ReferralRepository {
    save(referral: Referral): Promise<void>;
    findByToken(token: string): Promise<Referral | null>;
    findById(id: string): Promise<Referral | null>;
    findByReferredEmail(email: string): Promise<Referral | null>;
}
