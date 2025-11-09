import { Email } from '../entities/Email';

export interface EmailService {
  send(email: Email): Promise<void>;
}
