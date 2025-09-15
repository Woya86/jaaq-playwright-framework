import speakeasy from 'speakeasy';

export const generateTwoFactorCode = (secret: string): string => {
  return speakeasy.totp({
    secret: secret,
    encoding: 'base32'
  });
};
