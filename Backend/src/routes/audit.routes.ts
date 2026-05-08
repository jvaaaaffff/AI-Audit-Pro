import { Router } from 'express';
import { createAuditReportController } from '../controllers/audit.controller.js';
import { rateLimit } from '../middlewares/rateLimit.middleware.js';

const auditRouter = Router();

auditRouter.post('/reports', rateLimit('report', 20), createAuditReportController);

export default auditRouter;