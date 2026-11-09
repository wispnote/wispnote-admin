export type TAdmin = {
  email: string;
};

export type TAuthTokenPayload = {
  email: string;
};

export type TLoginResponse = TAdmin & {
  token: string;
};
