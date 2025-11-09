export class Referral {
    constructor(
        public readonly id: string,
        public readonly referrerName: string,
        public readonly referrerEmail: string,
        public readonly referredEmail: string,
        public readonly status: 'pending' | 'validated' | 'rejected' | 'completed',
        public readonly validationToken: string,
        public readonly createdAt: Date,
        public readonly referrerIp: string,
        public readonly referrerDevice: string,
        public readonly referredUserId?: string
    ) {}
}
