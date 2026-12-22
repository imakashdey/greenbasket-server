import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { authRoutes } from './modules/auth/auth.route';
import { productRoutes } from './modules/product/product.route';
import { cartRoutes } from './modules/cart/cart.route';
import { orderRoutes } from './modules/order/order.route';
import { paymentRoutes } from './modules/payment/payment.route';
import { adminRoutes } from './modules/admin/admin.route';
import { aiRoutes } from './modules/ai/ai.route';
import { userRoutes } from './modules/user/user.route';

const app: Application = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || '',
      'http://localhost:3000',
      'http://localhost:5173',
    ].filter(Boolean),
    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'GreenBasket Server is running smoothly!',
  });
});

export default app;
