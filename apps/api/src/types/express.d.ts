import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      id: string;
      email: string;
      fullName: string;
      roles: string[];
      permissions: string[];
      isSuperAdmin: boolean;
    };
  }
}
