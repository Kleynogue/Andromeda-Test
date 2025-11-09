import { Module } from '@nestjs/common';
import { ReferralsModule } from './referrals/referrals.module';
import { UsersModule } from './users/users.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [ReferralsModule, UsersModule, NotificationsModule],
})
export class AppModule {}

