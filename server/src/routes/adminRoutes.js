import { Router } from 'express';
import { getAdminStats } from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/stats', protect, authorize('admin'), getAdminStats);

export default router;
