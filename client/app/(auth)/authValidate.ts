import {
  EMAIL_IS_REQUIRED,
  INVALID_EMAIL,
  PASSWORD_IS_REQUIRED,
  PASSWORD_MUST_BE,
} from './constants';

export const authValidate = {
  email: (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return EMAIL_IS_REQUIRED;
    return /^\S+@\S+\.\S+$/.test(trimmed) ? null : INVALID_EMAIL;
  },

  password: (value: string) => {
    if (!value) return PASSWORD_IS_REQUIRED;
    if (value.length < 8) return PASSWORD_MUST_BE;
    return null;
  },
};
