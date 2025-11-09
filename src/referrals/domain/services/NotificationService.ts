export interface NotificationService {
    sendReferralLink(email: string, validationLink: string): Promise<void>;
    sendCoupon(email: string, couponCode: string): Promise<void>;
    sendFraudDetect(email: string, referralID: string): Promise<void>;
}
