export type FieldErrors = Record<string, string>;

export function validateLogin(username: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  if (username.trim().length < 3) {
    errors.username = 'Enter a username with at least 3 characters.';
  }
  if (password.length < 6) {
    errors.password = 'Your password must be at least 6 characters.';
  }
  return errors;
}

export function validateRegistration(
  name: string,
  username: string,
  password: string,
  confirmPassword: string,
): FieldErrors {
  const errors: FieldErrors = {};
  if (name.trim().length < 2) {
    errors.name = 'Enter your full name.';
  }
  if (username.trim().length < 3) {
    errors.username = 'Choose a username with at least 3 characters.';
  }
  if (password.length < 6) {
    errors.password = 'Use at least 6 characters for your password.';
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = 'Your passwords do not match.';
  }
  return errors;
}
