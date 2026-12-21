import { Product, IProduct } from './product.model';
import { Store } from '../store/store.model';

interface ProductQuery {
  search?: string;
  category?: string;
  storeId?: string;
  page?: number;
  limit?: number;
  discountedOnly?: string;
}

export const getAllProducts = async (query: ProductQuery) => {
  const { search, category, storeId, discountedOnly } = query;
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 12;
  const skip = (page - 1) * limit;

  const filter: Record<string, any> = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { storeName: { $regex: search, $options: 'i' } },
    ];
  }

  if (category && category !== 'all') {
    filter.category = { $regex: `^${category}$`, $options: 'i' };
  }

  if (storeId) {
    filter.storeId = storeId;
  }

  if (discountedOnly === 'true') {
    filter.discountedPrice = { $ne: null, $gt: 0 };
  }

  const [products, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  return {
    products,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getProductById = async (id: string) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const createProduct = async (data: Partial<IProduct>, managerStoreId: string) => {
  const store = await Store.findById(managerStoreId);
  if (!store) {
    throw new Error('Assigned store not found for this manager');
  }

  const product = await Product.create({
    ...data,
    storeId: store._id,
    storeName: store.name,
  });

  return product;
};

export const updateProduct = async (
  productId: string,
  data: Partial<IProduct>,
  managerStoreId: string
) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (product.storeId.toString() !== managerStoreId) {
    throw new Error('Forbidden: You can only update products from your own store');
  }

  Object.assign(product, data);
  await product.save();
  return product;
};

export const deleteProduct = async (productId: string, managerStoreId: string) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (product.storeId.toString() !== managerStoreId) {
    throw new Error('Forbidden: You can only delete products from your own store');
  }

  await product.deleteOne();
  return product;
};