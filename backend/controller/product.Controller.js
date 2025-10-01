import Product from '../models/productModel.js';
import Shop from '../models/shopModel.js';

const createProduct = async (req, res) => {
    try {
        const { shopId, name, description, price, countInStock } = req.body;

        if (!shopId || !name || price === undefined) {
            return res.status(400).json({ message: 'shopId, name and price are required' });
        }

        const shop = await Shop.findById(shopId);
        if (!shop) return res.status(404).json({ message: 'Shop not found' });
            if (shop.owner.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: "Not authorized or You can't own this shop" });
            }

        const product = await Product.create({
            shop: shopId,
            name,
            description: description || '',
            price: Number(price),
            countInStock: countInStock ?? 0,
            photo: req.file ? `/uploads/${req.file.filename}` : null
        });

        res.status(201).json(product);
    } catch (error) {
        console.error('createProduct error:', error);
        res.status(500).json({ message: 'Error creating product' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        const shop = await Shop.findById(product.shop);
        if (!shop) return res.status(404).json({ message: 'Shop not found' });
            if (shop.owner.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: "Not authorized or You can't own this shop" });
            }

        product.name = req.body.name ?? product.name;
        product.description = req.body.description ?? product.description;
        if (req.body.price) product.price = Number(req.body.price);
        if (req.body.countInStock) product.countInStock = Number(req.body.countInStock);

        if (req.file) {
            product.photo = `/uploads/${req.file.filename}`;
        }

        const updated = await product.save();
        res.json(updated);
    } catch (error) {
        console.error('updateProduct error:', error);
        res.status(500).json({ message: 'Error updating product' });
    }
};

export { 
    createProduct,
    updateProduct
}