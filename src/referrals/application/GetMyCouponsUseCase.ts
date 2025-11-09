import { Inject, Injectable } from '@nestjs/common';
import { Coupon } from '../domain/entities/Coupon';
import { CouponRepository } from '../domain/repositories/CouponRepository';

@Injectable()
export class GetMyCouponsUseCase {
  constructor(
    @Inject('CouponRepository') private readonly couponRepository: CouponRepository,
  ) {}

  async execute(userEmail: string): Promise<Coupon[]> {
    // This is inefficient for a real DB, but works for our in-memory repo.
    const allCoupons = await (this.couponRepository as any).findAll();
    const myCoupons = Array.from(allCoupons.values() as Iterable<Coupon>).filter(
      (c: Coupon) => c.ownerEmail === userEmail,
    );
    return myCoupons;
  }
}
