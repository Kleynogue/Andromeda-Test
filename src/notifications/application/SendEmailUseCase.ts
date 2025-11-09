import { Inject, Injectable } from '@nestjs/common';
import { Email } from '../domain/entities/Email';
import { EmailService } from '../domain/services/EmailService';

@Injectable()
export class SendEmailUseCase {
  constructor(
    @Inject('EmailService') private readonly emailService: EmailService,
  ) {}

  async execute(to: string, subject: string, body: string): Promise<void> {
    const email = new Email(to, subject, body);
    await this.emailService.send(email);
  }
}
