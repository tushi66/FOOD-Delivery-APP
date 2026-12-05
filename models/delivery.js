
import mongoose from 'mongoose';

const deliveryPartnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true
    },
    profileImage: {
      type: String,
      default: ''
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    licenseNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },
    vehicleType: {
      type: String,
      enum: ['Bike', 'Scooter', 'Bicycle'],
      required: true
    },
    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const DeliveryPartner = mongoose.model(
  'DeliveryPartner',
  deliveryPartnerSchema
);

export default DeliveryPartner;
