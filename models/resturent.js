import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
    {
        name: { type: String,required: true, trim: true },

        ownerName: { type: String, required: true, trim: true},

        email: { type: String,required: true, unique: true, lowercase: true, trim: true },

        phone: { type: String,required: true },

        address: { type: String,required: true },

        description: { type: String,required: true },

        image: { type: String,default: ''},

        rating: { type: Number, default: 0, min: 0, max: 5 },

        isOpen: { type: Boolean,default: true },
       

        deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryPartner', default: null },
    },
    {
        timestamps: true
    }
);

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;