export type IdentityIqPartnerTokenResponse = {
  accessToken: string;
  expiresIn: number;
};

export type IdentityIqMemberTokenResponse = {
  accessToken: string;
  expiresIn: number;
};

export type GetIdentityIqPartnerToken = {
  data: {
    accessToken: string;
    expiresIn: number;
  };
};

export type GetIdentityIqMemberToken = {
  data: {
    accessToken: string;
    expiresIn: number;
  };
};
