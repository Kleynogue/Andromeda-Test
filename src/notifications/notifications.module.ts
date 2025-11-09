import { Module } from '@nestjs/common';
import { SendEmailUseCase } from './application/SendEmailUseCase';
import { ConsoleEmailService } from './infrastructure/services/ConsoleEmailService';

const emailServiceProvider = {
  provide: 'EmailService',
  useClass: ConsoleEmailService,
};

@Module({
  providers: [SendEmailUseCase, emailServiceProvider],
  exports: [SendEmailUseCase], // Export the use case to be used in other modules
})
export class NotificationsModule {}
