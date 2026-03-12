export type LoginRequest = {
  userLogin: string;   
  password: string;
};

export type DataResponseToken = {
  accessToken: string;
};


export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
};


export type RegisterRequest = {
  fullName: string;
  email: string;
  userName: string;
  numberPhone: string;
  password: string;
};

export type VerifyAccountRequest = {
  userId : string,
  Code: string;
};
export type ResendOtpRequest = {
  idUser: string | null;
};


export type DataResponseUser = {
  id: string;
  userName: string;
  fullName: string;
  email: string;
  numberPhone: string;
  isActive: boolean;
  point: number;
};

export type ConfirmExternalLinkRequest = {
  linkingToken: string;
  otp: string;
};


export type ResendExternalLinkOtpRequest = {
  linkingToken: string;
};