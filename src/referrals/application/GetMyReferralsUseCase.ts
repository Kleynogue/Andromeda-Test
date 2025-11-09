import { Inject, Injectable } from '@nestjs/common';
import { Referral } from '../domain/entities/Referral';
import { ReferralRepository } from '../domain/repositories/ReferralRepository';

@Injectable()
export class GetMyReferralsUseCase {
  constructor(
    @Inject('ReferralRepository') private readonly referralRepository: ReferralRepository,
  ) {}

  async execute(userEmail: string): Promise<Referral[]> {
    // This is inefficient for a real DB, but works for our in-memory repo.
    // In a real DB, you'd have a method like `findByReferrerEmail(email)`.
    const allReferrals = await (this.referralRepository as any).findAll();
    const myReferrals = Array.from(allReferrals.values() as Iterable<Referral>).filter(
      (r: Referral) => r.referrerEmail === userEmail,
    );
    return myReferrals;
  }
}
