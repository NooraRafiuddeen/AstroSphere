import type {
  AuthTokens,
  AuthUser,
  RegistrationInput,
} from '../types/auth';

const API_BASE_URL = 'https://dummyjson.com';

export class AuthApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly kind: 'network' | 'http' | 'response' = 'response',
  ) {
    super(message);
    this.name = 'AuthApiError';
  }
}

type LoginResult = {
  user: AuthUser;
  tokens: AuthTokens;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getErrorMessage(payload: unknown): string | null {
  if (!isRecord(payload)) return null;

  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message;
  }
  if (typeof payload.error === 'string' && payload.error.trim()) {
    return payload.error;
  }
  return null;
}

async function request(path: string, init: RequestInit): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, init);
  } catch {
    throw new AuthApiError(
      'Unable to reach DummyJSON. Check your internet connection and try again.',
      undefined,
      'network',
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw new AuthApiError(
        `DummyJSON returned an HTTP ${response.status} response.`,
        response.status,
        'http',
      );
    }
    throw new AuthApiError(
      'DummyJSON returned an unreadable response. Please try again.',
      response.status,
      'response',
    );
  }

  if (!response.ok) {
    throw new AuthApiError(
      getErrorMessage(payload) ??
        `DummyJSON returned an HTTP ${response.status} response.`,
      response.status,
      'http',
    );
  }

  return payload;
}

function requireRecord(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) {
    throw new AuthApiError(
      'DummyJSON returned data in an unexpected format. Please try again.',
    );
  }
  return payload;
}

function parseUser(payload: unknown): AuthUser {
  const user = requireRecord(payload);
  if (
    typeof user.id !== 'number' ||
    typeof user.username !== 'string' ||
    typeof user.firstName !== 'string' ||
    typeof user.lastName !== 'string'
  ) {
    throw new AuthApiError(
      'DummyJSON returned incomplete profile data. Please try again.',
    );
  }

  return {
    id: user.id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    ...(typeof user.email === 'string' ? { email: user.email } : {}),
    ...(typeof user.image === 'string' ? { image: user.image } : {}),
  };
}

function parseTokens(payload: unknown): AuthTokens {
  const tokens = requireRecord(payload);
  if (
    typeof tokens.accessToken !== 'string' ||
    !tokens.accessToken ||
    typeof tokens.refreshToken !== 'string' ||
    !tokens.refreshToken
  ) {
    throw new AuthApiError(
      'DummyJSON did not return valid authentication tokens.',
    );
  }
  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
}

function jsonRequest(method: 'POST', body: unknown): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export async function login(
  username: string,
  password: string,
): Promise<LoginResult> {
  const payload = requireRecord(
    await request(
      '/auth/login',
      jsonRequest('POST', { username, password }),
    ),
  );
  return {
    user: parseUser(payload),
    tokens: parseTokens(payload),
  };
}

export async function register(input: RegistrationInput): Promise<void> {
  const [firstName, ...lastNameParts] = input.fullName.trim().split(/\s+/);
  const payload = requireRecord(
    await request(
      '/users/add',
      jsonRequest('POST', {
        firstName,
        lastName: lastNameParts.join(' '),
        username: input.username,
        password: input.password,
      }),
    ),
  );
  if (typeof payload.id !== 'number' || typeof payload.username !== 'string') {
    throw new AuthApiError(
      'DummyJSON could not confirm the simulated registration.',
    );
  }
}

export async function getCurrentUser(accessToken: string): Promise<AuthUser> {
  const payload = await request('/auth/me', {
    method: 'GET',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return parseUser(payload);
}

export async function refreshTokens(
  refreshToken: string,
): Promise<AuthTokens> {
  const payload = await request(
    '/auth/refresh',
    jsonRequest('POST', { refreshToken }),
  );
  return parseTokens(payload);
}

export function isUnauthorizedAuthError(error: unknown): boolean {
  return (
    error instanceof AuthApiError &&
    (error.status === 401 || error.status === 403)
  );
}

export function getAuthErrorMessage(error: unknown): string {
  if (typeof error === 'string' && error.trim()) return error;
  if (error instanceof AuthApiError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return 'An unexpected authentication error occurred. Please try again.';
}
