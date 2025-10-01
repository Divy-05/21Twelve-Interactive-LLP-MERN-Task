import express from 'express';
import { 
    createShop, 
    updateShop, 
    getAllShops,
    getShopProducts
} from '../controller/shop.Controller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/getallshop', getAllShops);
router.get('/getShopProducts/:id', getShopProducts);
router.post('/createshop', protect, createShop);
router.put('/updateshop/:id', protect, updateShop);

export default router;