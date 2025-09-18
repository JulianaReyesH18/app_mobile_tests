import {TFunction} from 'i18next';

const passwordRegex =
  /^(?=.*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z])(?=.*\d).{6,}$/;

export function validatePassword(
  password: string,
  t: TFunction<'translation', undefined>,
): string | null {
  if (!password) {
    return null;
  }
  if (!passwordRegex.test(password)) {
    return t('auth.createPassword.passwordValidationText');
  }

  return null;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
  t: TFunction<'translation', undefined>,
): string | null {
  if (!confirmPassword) {
    return null;
  }
  if (password !== confirmPassword) {
    return t('auth.changePassword.passwordMatchError');
  }

  return null;
}
