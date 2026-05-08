import { Router } from 'express';
import { shareController } from '../controllers/share.controller.js';

const shareRouter = Router();

shareRouter.get('/share/:id', shareController);

export default shareRouter;