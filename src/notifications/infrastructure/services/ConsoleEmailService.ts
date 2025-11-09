import { Injectable } from '@nestjs/common';
import { appendFile } from 'fs/promises';
import { Email } from '../../domain/entities/Email';
import { EmailService } from '../../domain/services/EmailService';

@Injectable()
export class ConsoleEmailService implements EmailService {
  private readonly logFile = 'email-simulation.log';

  async send(email: Email): Promise<void> {
    const logContent = `
--- [EMAIL SIMULATION | ${new Date().toISOString()}] ---
To: ${email.to}
From: ${email.from}
Subject: ${email.subject}
--- Body ---
${email.body}
--- [END OF EMAIL] ---
`;
    try {
      await appendFile(this.logFile, logContent);
    } catch (error) {
      console.error('Failed to write to email log file:', error);
    }
  }
}
