import { describe, expect, it } from '@jest/globals';
import { validateLogin, validateRegistration } from '../src/utils/validation';

describe('authentication form validation', () => {
  it('rejects empty login credentials', () => {
    expect(validateLogin('', '')).toEqual({
      username: 'Enter a username with at least 3 characters.',
      password: 'Your password must be at least 6 characters.',
    });
  });

  it('reports a registration password mismatch', () => {
    expect(
      validateRegistration('Maya Chen', 'mayachen', 'cosmos123', 'cosmos124'),
    ).toEqual({ confirmPassword: 'Your passwords do not match.' });
  });
});
