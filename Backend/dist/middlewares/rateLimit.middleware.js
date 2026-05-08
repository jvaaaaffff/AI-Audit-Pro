const requestCounts = new Map();
export function rateLimit(keyPrefix, limit = 30, windowMs = 10 * 60 * 1000) {
    return (req, res, next) => {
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
