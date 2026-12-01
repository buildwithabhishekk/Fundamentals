/// adds the id field to Express Request

declare global {
  namespace Express {
    interface Request {
      id?: string;
      userId?: string;
      role?: string;
    }
  }
}

export { };
