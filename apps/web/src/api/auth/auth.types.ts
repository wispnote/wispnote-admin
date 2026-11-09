export type TAdmin = {
  email: string;
};

export type TLoginRequestParams = {
  email: string;
  password: string;
};

export type TLoginResponse = TAdmin & {
  token: string;
};
