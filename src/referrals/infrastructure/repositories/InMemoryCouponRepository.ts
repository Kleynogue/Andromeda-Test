import { Injectable } from '@nestjs/common';
import { Coupon } from "../../domain/entities/Coupon";
import { CouponRepository } from "../../domain/repositories/CouponRepository";

@Injectable()
export class InMemoryCouponRepository implements CouponRepository {
    private coupons = new Map<string, Coupon>();

    async save(coupon: Coupon): Promise<void> {
        console.log(`[DB SIMULATION] Writing to 'coupons' table:`, coupon);
        this.coupons.set(coupon.id, coupon);
    }

    // Helper for simulation
    async findAll(): Promise<Map<string, Coupon>> {
        return this.coupons;
    }
}
