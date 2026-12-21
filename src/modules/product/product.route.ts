import { Router } from 'express';
import {
  getProducts,
  getSingleProduct,
  getMyStoreProducts,
  addProduct,
  editProduct,
  removeProduct,
} from './product.controller';
import { verifyAuth, authorizeRoles } from '../../middlewares/auth.middleware';

const router = Router();


router.get('/', getProducts);

router.get('/my-store', verifyAuth, authorizeRoles('manager'), getMyStoreProducts);

router.get('/:id', getSingleProduct);


router.post('/', verifyAuth, authorizeRoles('manager'), addProduct);
router.patch('/:id', verifyAuth, authorizeRoles('manager'), editProduct);
router.delete('/:id', verifyAuth, authorizeRoles('manager'), removeProduct);

export const productRoutes = router;
