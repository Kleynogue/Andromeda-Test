export class Coupon {
    constructor(
        public readonly id: string,
        public readonly code: string,
        public readonly ownerEmail: string,
        public readonly isRedeemed: boolean,
        public readonly createdAt: Date
    ) {}
}
