import {t} from 'i18next';

export const emailValidator = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return t('auth.input.emailError');
  }
  return null;
};

export const passwordValidator = (password: string): string | null => {
  if (!password || password.length < 6) {
    return t('auth.input.passwordError');
  }
  return null;
};
