import { Request, Response } from 'express';
import * as productService from './product.service';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const result = await productService.getAllProducts(req.query);
    return res.status(200).json({
      success: true,
      message: 'Products retrieved successfully',
      data: result.products,
      meta: result.meta,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.getProductById(req.params.id as string);
    return res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const getMyStoreProducts = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned to this manager' });
    }
    const result = await productService.getAllProducts({ ...req.query, storeId });
    return res.status(200).json({
      success: true,
      data: result.products,
      meta: result.meta,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addProduct = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned to this manager' });
    }
    const product = await productService.createProduct(req.body, storeId);
    return res.status(201).json({
      success: true,
      message: 'Product added successfully',
      data: product,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const editProduct = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned' });
    }
    const product = await productService.updateProduct(req.params.id as string, req.body, storeId);
    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error: any) {
    const status = error.message.startsWith('Forbidden') ? 403 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const removeProduct = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned' });
    }
    await productService.deleteProduct(req.params.id as string, storeId);
    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error: any) {
    const status = error.message.startsWith('Forbidden') ? 403 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};
