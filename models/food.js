import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },

        restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },

        description: { type: String, required: true },

        price: { type: Number, required: true, min: 0 },

        category: { type: String, required: true },

        image: { type: String, default: ''},

        isAvailable: { type: Boolean, default: true },

        rating: { type: Number, default: 0, min: 0, max: 5 }
    },
    {
        timestamps: true
    }
);

const Food = mongoose.model('Food', foodSchema);

export default Food;

