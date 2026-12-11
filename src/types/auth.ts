export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email?: string;
  image?: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type RegistrationInput = {
  fullName: string;
  username: string;
  password: string;
};

export type AuthFeedback = {
  kind: 'error' | 'success';
  message: string;
};

export type AuthState =
  | {
      status: 'restoring';
      user: null;
      feedback: null;
    }
  | {
      status: 'unauthenticated';
      user: null;
      feedback: AuthFeedback | null;
    }
  | {
      status: 'authenticated';
      user: AuthUser;
      feedback: null;
    };
