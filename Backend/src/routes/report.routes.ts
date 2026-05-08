import { Router } from 'express';
import { getReportController, saveLeadController } from '../controllers/report.controller.js';
import { rateLimit } from '../middlewares/rateLimit.middleware.js';

const reportRouter = Router();

reportRouter.get('/reports/:id', getReportController);
reportRouter.post('/reports/:id/leads', rateLimit('lead', 10), saveLeadController);

export default reportRouter;