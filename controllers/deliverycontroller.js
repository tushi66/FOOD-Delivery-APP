
import DeliveryPartner from '../models/delivery.js';

export const createDeliveryPartner = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      profileImage,
      city,
      licenseNumber,
      vehicleType,
      vehicleNumber
    } = req.body;

    if ( !name || !email || !phone || !city || !licenseNumber || !vehicleType || !vehicleNumber ) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }

    const existingPartner = await DeliveryPartner.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { licenseNumber: licenseNumber.toUpperCase().trim() },
        { vehicleNumber: vehicleNumber.toUpperCase().trim() }
      ]
    });

    if (existingPartner) {
      return res.status(409).json({
        success: false,
        message: 'Email, license number, or vehicle number already exists'
      });
    }

    const partner = await DeliveryPartner.create({
      name,
      email,
      phone,
      profileImage: req.file ? `/uploads/${req.file.filename}` : '',
      city,
      licenseNumber,
      vehicleType,
      vehicleNumber
    });

    res.status(201).json({
      success: true,
      message: 'Delivery partner created successfully',
      partner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// get all delivery

export const getAllDeliveryPartners = async (req, res) => {
  try {
    const partners = await DeliveryPartner.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: partners.length,
      partners
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//single delivery


export const getSingleDeliveryPartner = async (req, res) => {
  try {
    const partner = await DeliveryPartner.findById(req.params.id);

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: 'Delivery partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery partner fetched successfully',
      partner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// updated


export const updateDeliveryPartner = async (req, res) => {
  try {
    const {
      name,
      phone,
      profileImage,
      city,
      licenseNumber,
      vehicleType,
      vehicleNumber,
      isAvailable,
      isActive
    } = req.body;

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (profileImage !== undefined) updateData.profileImage = profileImage;
    if (city !== undefined) updateData.city = city;
    if (licenseNumber !== undefined) updateData.licenseNumber = licenseNumber;
    if (vehicleType !== undefined) updateData.vehicleType = vehicleType;
    if (vehicleNumber !== undefined) updateData.vehicleNumber = vehicleNumber;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable;
    if (isActive !== undefined) updateData.isActive = isActive;

    const partner = await DeliveryPartner.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: 'Delivery partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery partner updated successfully',
      partner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// deletd

export const deleteDeliveryPartner = async (req, res) => {
  try {
    const partner = await DeliveryPartner.findByIdAndDelete(
      req.params.id
    );

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: 'Delivery partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery partner deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};