import { Order, OrderStatus } from './order.model';
import { Transaction } from './transaction.model';
import { Cart } from '../cart/cart.model';
import { Product } from '../product/product.model';
import { User } from '../user/user.model';

interface DeliveryInfo {
  name: string;
  contactNumber: string;
  address: string;
}

const generateOrderNumber = () => {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `GB-${Date.now().toString().slice(-6)}-${random}`;
};

export const placeOrderFromCart = async (
  customerId: string,
  deliveryInfo: DeliveryInfo,
  paymentMethod: 'COD' | 'STRIPE' | 'SSLCOMMERZ' = 'COD'
) => {
  const cart = await Cart.findOne({ userId: customerId });
  if (!cart || cart.items.length === 0) {
    throw new Error('Your cart is empty');
  }

  const user = await User.findById(customerId);
  if (!user) {
    throw new Error('User not found');
  }

  const itemsByStore: Record<string, typeof cart.items> = {};

  for (const item of cart.items) {
    const product = await Product.findById(item.productId);
    if (!product || product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${item.name}`);
    }

    const storeKey = item.storeId.toString();
    if (!itemsByStore[storeKey]) {
      itemsByStore[storeKey] = [];
    }
    itemsByStore[storeKey].push(item);
  }

  const deliveryCharge = 60; 
  const createdOrders = [];

  for (const storeKey of Object.keys(itemsByStore)) {
    const storeItems = itemsByStore[storeKey];
    const subtotal = storeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = 0;
    const totalAmount = subtotal - discount + deliveryCharge;
    const orderNumber = generateOrderNumber();
    const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const order = await Order.create({
      orderNumber,
      customerId: user._id,
      customerName: user.name,
      storeId: storeItems[0].storeId,
      storeName: storeItems[0].storeName,
      items: storeItems.map((i) => ({
        productId: i.productId,
        name: i.name,
        imageUrl: i.imageUrl,
        unit: i.unit,
        price: i.price,
        quantity: i.quantity,
      })),
      deliveryInfo,
      subtotal,
      discount,
      deliveryCharge,
      totalAmount,
      paymentMethod,
      paymentStatus: 'Unpaid',
      orderStatus: 'Pending',
      transactionId,
    });

    await Transaction.create({
      transactionId,
      orderId: order._id,
      orderNumber: order.orderNumber,
      customerId: user._id,
      customerName: user.name,
      amount: totalAmount,
      status: 'Unpaid',
    });

    for (const item of storeItems) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity },
      });
    }

    createdOrders.push(order);
  }

  cart.items = [];
  await cart.save();

  return createdOrders;
};

export const getCustomerOrders = async (customerId: string) => {
  return Order.find({ customerId }).sort({ createdAt: -1 });
};

export const cancelCustomerOrder = async (orderId: string, customerId: string) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new Error('Order not found');
  }

  if (order.customerId.toString() !== customerId) {
    throw new Error('Forbidden: You can only cancel your own orders');
  }

  if (['Delivered', 'Cancelled', 'Out for Delivery'].includes(order.orderStatus)) {
    throw new Error(`Cannot cancel order with status: ${order.orderStatus}`);
  }

  order.orderStatus = 'Cancelled';
  await order.save();

  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: item.quantity },
    });
  }

  await Transaction.findOneAndUpdate(
    { orderId: order._id },
    { status: 'Cancelled' }
  );

  return order;
};

export const getManagerOrders = async (storeId: string) => {
  return Order.find({ storeId }).sort({ createdAt: -1 });
};

export const updateOrderStatusByManager = async (
  orderId: string,
  storeId: string,
  orderStatus: OrderStatus
) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new Error('Order not found');
  }

  if (order.storeId.toString() !== storeId) {
    throw new Error('Forbidden: You can only update orders from your own store');
  }

  order.orderStatus = orderStatus;

  
  if (orderStatus === 'Delivered' && order.paymentMethod === 'COD') {
    order.paymentStatus = 'Paid';
    await Transaction.findOneAndUpdate(
      { orderId: order._id },
      { status: 'Paid', paidAt: new Date() }
    );
  }

  await order.save();
  return order;
};
