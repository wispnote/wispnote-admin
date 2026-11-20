import type { TMailMessage, TMailSender } from '../../models/mail-model.js';
import Logging from '../../utils/logging.js';

export const mockMailSender: TMailSender = {
  async send(message: TMailMessage): Promise<void> {
    Logging.info('Mock mail', message);
  },
};
