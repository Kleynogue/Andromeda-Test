import { Referral } from "../entities/Referral";

export interface AntiFraudService {
    validateReferral(referral: Referral, ip: string, device: string): Promise<boolean>;
}
