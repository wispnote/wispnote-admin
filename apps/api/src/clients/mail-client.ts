import type { TMailMessage, TMailSender } from '../models/mail-model.js';
import { config } from '../utils/config.js';
import { mockMailSender } from './mail/mock-mail-sender.js';

async function resolveMailSender(): Promise<TMailSender> {
  if (config.mail.provider === 'smtp') {
    const { smtpMailSender } = await import('./mail/smtp-mail-sender.js');
    return smtpMailSender;
  }

  return mockMailSender;
}

const mailSender = await resolveMailSender();

export class MailClient {
  static send(message: TMailMessage): Promise<void> {
    return mailSender.send(message);
  }
}
