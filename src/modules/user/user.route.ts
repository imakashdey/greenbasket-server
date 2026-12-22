import { Router } from 'express';
import { getMyProfile, updateMyProfile } from './user.controller';
import { verifyAuth } from '../../middlewares/auth.middleware';

const router = Router();

router.use(verifyAuth);
router.get('/me', getMyProfile);
router.patch('/me', updateMyProfile);

export const userRoutes = router;

