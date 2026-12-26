import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import { authRoutes } from './modules/auth/auth.route';
import { productRoutes } from './modules/product/product.route';
import { cartRoutes } from './modules/cart/cart.route';
import { orderRoutes } from './modules/order/order.route';
import { paymentRoutes } from './modules/payment/payment.route';
import { adminRoutes } from './modules/admin/admin.route';
import { aiRoutes } from './modules/ai/ai.route';
import { userRoutes } from './modules/user/user.route';

const app: Application = express();

const allowedOrigins = [
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map((u) => u.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  'https://greenbasket-client-vbs7.vercel.app',
  'http://localhost:3000',
  'http://localhost:5173',
];

app.use(express.json({ limit: '10mb' }));
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'GreenBasket Server is running smoothly!',
  });
});

// Ensure MongoDB is connected before handling any /api/* request on Vercel serverless
app.use('/api', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await connectDB();
    next();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Database connection failed';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/users', userRoutes);

export default app;
