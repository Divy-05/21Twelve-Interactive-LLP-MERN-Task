import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        default: '' 
    },
    owner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
},{
    timestamps: true
}
);

const Shop = mongoose.model('Shop', shopSchema);
export default Shop;