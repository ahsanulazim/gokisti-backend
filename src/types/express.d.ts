export interface AuthUser {
  firebaseUid: string;
  name: string | null;
  email?: string;
  emailVerified?: boolean;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}
