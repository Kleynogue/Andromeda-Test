import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { forwardRef } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module';
import { ReferralsModule } from '../referrals/referrals.module';
import { UsersController } from './infrastructure/controllers/UsersController';
import { ProfileController } from './infrastructure/controllers/ProfileController';
import { RegisterUserUseCase } from './application/RegisterUserUseCase';
import { LoginUserUseCase } from './application/LoginUserUseCase';
import { FindUserByEmailUseCase } from './application/FindUserByEmailUseCase';
import { InMemoryUserRepository } from './infrastructure/repositories/InMemoryUserRepository';
import { BcryptPasswordService } from './infrastructure/services/BcryptPasswordService';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy';
import { jwtConstants } from './infrastructure/auth/constants';

const userRepositoryProvider = {
  provide: 'UserRepository',
  useClass: InMemoryUserRepository,
};

const passwordServiceProvider = {
  provide: 'PasswordService',
  useClass: BcryptPasswordService,
};

@Module({
  imports: [
    PassportModule,
    NotificationsModule,
    forwardRef(() => ReferralsModule),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [UsersController, ProfileController],
  providers: [
    RegisterUserUseCase,
    LoginUserUseCase,
    FindUserByEmailUseCase,
    userRepositoryProvider,
    passwordServiceProvider,
    JwtStrategy,
  ],
  exports: [FindUserByEmailUseCase],
})
export class UsersModule {}
