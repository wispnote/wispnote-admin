import nodemailer from 'nodemailer';

import type { TMailMessage, TMailSender } from '../../models/mail-model.js';
import { config } from '../../utils/config.js';
import Logging from '../../utils/logging.js';

const IMPLICIT_TLS_PORT = 465;

const transport = nodemailer.createTransport({
  host: config.mail.smtp.host,
  port: config.mail.smtp.port,
  secure: config.mail.smtp.port === IMPLICIT_TLS_PORT,
  requireTLS: config.mail.smtp.port !== IMPLICIT_TLS_PORT,
  auth: {
    user: config.mail.smtp.username,
    pass: config.mail.smtp.password,
  },
});

export const smtpMailSender: TMailSender = {
  async send(message: TMailMessage): Promise<void> {
    Logging.info('Sending mail', { to: message.to, subject: message.subject });

    await transport.sendMail({
      from: { name: config.mail.fromName, address: config.mail.from },
      to: message.to,
      subject: message.subject,
      text: message.body,
    });

    Logging.info('Mail sent', { to: message.to });
  },
};
