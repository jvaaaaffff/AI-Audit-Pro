import { NextFunction, Request, Response } from 'express';

const requestCounts = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(keyPrefix: string, limit = 30, windowMs = 10 * 60 * 1000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || 'unknown';
    const key = `${keyPrefix}:${ip}`;
    const now = Date.now();
    const current = requestCounts.get(key);

    if (!current || current.resetAt < now) {
      requestCounts.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (current.count >= limit) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }

    current.count += 1;
    next();
  };
}