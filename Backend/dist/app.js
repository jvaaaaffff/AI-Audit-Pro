import cors from 'cors';
import express from 'express';
import path from 'node:path';
import healthRouter from './routes/health.routes.js';
import auditRouter from './routes/audit.routes.js';
import reportRouter from './routes/report.routes.js';
import shareRouter from './routes/share.routes.js';
export function createApp() {
    const app = express();
    const frontendDist = path.resolve(process.cwd(), '..', 'Frontend', 'dist');
    app.use(cors({ origin: true, credentials: true }));
    app.use(express.json({ limit: '1mb' }));
    app.use(healthRouter);
    app.use('/api', auditRouter);
    app.use('/api', reportRouter);
    app.use(shareRouter);
    app.use('/app', express.static(frontendDist));
    app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api/') || req.path.startsWith('/share/')) {
            next();
            return;
        }
        const indexPath = path.join(frontendDist, 'index.html');
        res.sendFile(indexPath, (err) => {
            if (err) {
                next();
            }
        });
    });
    return app;
}
