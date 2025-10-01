import Shop from '../models/shopModel.js';
import Product from '../models/productModel.js';

const createShop = async (req, res) => {
    try {
        const { name, description } = req.body;
        if (!name) return res.status(400).json({ message: 'Shop name is required' });

        const shop = await Shop.create({
            name,
            description: description || '',
            owner: req.user._id
        });

        res.status(201).json(shop);
    } catch (error) {
        console.error('createShop error:', error);
        res.status(500).json({ message: 'Error creating shop' });
    }
};

const updateShop = async (req, res) => {
    try {
        const shopId = req.params.id;
        const shop = await Shop.findById(shopId);

        if (!shop) return res.status(404).json({ message: 'Shop not found' });
        if (shop.owner.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not authorized' });

        shop.name = req.body.name ?? shop.name;
        shop.description = req.body.description ?? shop.description;

        const updated = await shop.save();
        res.json(updated);
    } catch (error) {
        console.error('updateShop error:', error);
        res.status(500).json({ message: 'Error updating shop' });
    }
};

const getAllShops = async (req, res) => {
    try {
        const shops = await Shop.find().lean();
        const shopsWithProducts = await Promise.all(
            shops.map(async (s) => {
                const products = await Product.find({ shop: s._id }).lean();
                return { ...s};
            })
        );
        res.json(shopsWithProducts);
    } catch (error) {
        console.error('getAllShopsWithProducts error:', error);
        res.status(500).json({ message: 'Error fetching shops' });
    }
};

const getShopProducts = async (req, res) => {
    try {
        const shopId = req.params.id;
        const shop = await Shop.findById(shopId);
        if (!shop) return res.status(404).json({ message: 'Shop not found' });

        const products = await Product.find({ shop: shopId }).lean();
        res.json(products);
    } catch (error) {
        console.error('getShopProducts error:', error);
        res.status(500).json({ message: 'Error fetching products for shop' });
    }
};

export {
    createShop,
    updateShop,
    getAllShops,
    getShopProducts
}