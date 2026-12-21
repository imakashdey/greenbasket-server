import { Cart } from './cart.model';
import { Product } from '../product/product.model';

const formatCartResponse = (cart: any) => {
  const items = cart?.items || [];
  const totalQuantity = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  return {
    items,
    totalQuantity,
    totalPrice,
  };
};


export const getUserCart = async (userId: string) => {
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }
  return formatCartResponse(cart);
};


export const addToCart = async (userId: string, productId: string, quantity = 1) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    throw new Error('Insufficient stock for this product');
  }

  const effectivePrice =
    product.discountedPrice && product.discountedPrice > 0
      ? product.discountedPrice
      : product.price;

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  const existingIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (existingIndex > -1) {
    const newQuantity = cart.items[existingIndex].quantity + quantity;
    if (product.stock < newQuantity) {
      throw new Error(`Only ${product.stock} items available in stock`);
    }
    cart.items[existingIndex].quantity = newQuantity;
    cart.items[existingIndex].price = effectivePrice;
  } else {
    cart.items.push({
      productId: product._id as any,
      name: product.name,
      imageUrl: product.imageUrl,
      storeId: product.storeId,
      storeName: product.storeName,
      unit: product.unit,
      price: effectivePrice,
      quantity,
    });
  }

  await cart.save();
  return formatCartResponse(cart);
};

export const updateCartItemQuantity = async (
  userId: string,
  productId: string,
  quantity: number
) => {
  if (quantity < 1) {
    throw new Error('Quantity must be at least 1');
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    throw new Error(`Only ${product.stock} items available in stock`);
  }

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    throw new Error('Cart not found');
  }

  const item = cart.items.find((i) => i.productId.toString() === productId);
  if (!item) {
    throw new Error('Product not found in cart');
  }

  item.quantity = quantity;
  await cart.save();
  return formatCartResponse(cart);
};


export const removeCartItem = async (userId: string, productId: string) => {
  const cart = await Cart.findOne({ userId });
  if (!cart) {
    throw new Error('Cart not found');
  }

  cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
  await cart.save();
  return formatCartResponse(cart);
};


export const clearUserCart = async (userId: string) => {
  const cart = await Cart.findOneAndUpdate(
    { userId },
    { $set: { items: [] } },
    { new: true, upsert: true }
  );
  return formatCartResponse(cart);
};
