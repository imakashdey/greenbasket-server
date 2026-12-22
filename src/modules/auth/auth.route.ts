import { Router } from 'express';
import { register, login, getMe, googleLogin } from './auth.controller';
import { verifyAuth } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', verifyAuth, getMe);
router.post('/google', googleLogin);


export const authRoutes = router;
