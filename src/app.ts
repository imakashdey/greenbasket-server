import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { authRoutes } from './modules/auth/auth.route';
import { productRoutes } from './modules/product/product.route';
import { cartRoutes } from './modules/cart/cart.route';
import { orderRoutes } from './modules/order/order.route';
import { paymentRoutes } from './modules/payment/payment.route';




const app: Application = express();

// মিডলওয়্যার
app.use(express.json());
app.use(authRoutes);
app.use(
  cors({
    origin: [process.env.CLIENT_URL as string, 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);


// হেলথ চেক রাউট (সার্ভার ঠিকমতো চলছে কি না দেখার জন্য)
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'GreenBasket Server is running smoothly!',
  });
});

export default app;
