export type TMailMessage = {
  to: string;
  subject: string;
  body: string;
};

export type TMailSender = {
  send: (message: TMailMessage) => Promise<void>;
};
