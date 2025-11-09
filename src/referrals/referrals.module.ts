import { forwardRef, Module } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module';
import { UsersModule } from '../users/users.module';
import { ReferralController } from './infrastructure/controllers/ReferralController';
import { CreateReferralUseCase } from './application/CreateReferralUseCase';
import { ValidateReferralUseCase } from './application/ValidateReferralUseCase';
import { GetMyReferralsUseCase } from './application/GetMyReferralsUseCase';
import { GetMyCouponsUseCase } from './application/GetMyCouponsUseCase';
import { InMemoryReferralRepository } from './infrastructure/repositories/InMemoryReferralRepository';
import { InMemoryCouponRepository } from './infrastructure/repositories/InMemoryCouponRepository';
import { ConsoleNotificationService } from './infrastructure/services/ConsoleNotificationService';
import { AntiFraudServiceImpl } from './infrastructure/services/AntiFraudServiceImpl';

// Custom providers to map interfaces (ports) to implementations (adapters)
const referralRepositoryProvider = {
  provide: 'ReferralRepository',
  useClass: InMemoryReferralRepository,
};

const couponRepositoryProvider = {
  provide: 'CouponRepository',
  useClass: InMemoryCouponRepository,
};

const notificationServiceProvider = {
  provide: 'NotificationService',
  useClass: ConsoleNotificationService,
};

const antiFraudServiceProvider = {
  provide: 'AntiFraudService',
  useClass: AntiFraudServiceImpl,
};

@Module({
  imports: [NotificationsModule, forwardRef(() => UsersModule)],
  controllers: [ReferralController],
  providers: [
    CreateReferralUseCase,
    ValidateReferralUseCase,
    GetMyReferralsUseCase,
    GetMyCouponsUseCase,
    referralRepositoryProvider,
    couponRepositoryProvider,
    notificationServiceProvider,
    antiFraudServiceProvider,
  ],
  exports: [
    GetMyReferralsUseCase,
    GetMyCouponsUseCase,
    referralRepositoryProvider,
    couponRepositoryProvider,
    notificationServiceProvider,
  ],
})
export class ReferralsModule {}
