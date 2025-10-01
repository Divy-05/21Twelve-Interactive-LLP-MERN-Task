import express from 'express';
import { 
    createProduct, 
    updateProduct 
} from '../controller/product.Controller.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/createproduct', protect, upload.single('photo'), createProduct);
router.put('/updateproduct/:id', protect, upload.single('photo'), updateProduct);

export default router;
