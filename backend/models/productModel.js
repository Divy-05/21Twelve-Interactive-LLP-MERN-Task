import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    shop: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Shop', 
        required: true 
    },
    name: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        default: '' 
    },
    price: { 
        type: Number, 
        required: true 
    },
    countInStock: { 
        type: Number, 
        default: 0 
    },
    photo: { 
        type: String 
    },
},{
    timestamps: true
}
);

const Product = mongoose.model('Product', productSchema);
export default Product;