import Restaurant from '../models/resturent.js';

export const createRestaurant = async (req, res) => {
    try {
        const {
            name,
            ownerName,
            email,
            phone,
            address,
            description,
            image
        } = req.body;

        if (
            !name || !ownerName || !email || !phone || !address || !description ) {
            return res.status(400).json({
                success: false,
                message: 'All required fields must be provided'
            });
        }

        const existingRestaurant = await Restaurant.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingRestaurant) {
            return res.status(409).json({
                success: false,
                message: 'Restaurant email already exists'
            });
        }

        // Create restaurant
        const restaurant = await Restaurant.create({
            name,
            ownerName,
            email,
            phone,
            address,
            description,
            image: req.file ? `/uploads/${req.file.filename}` : ''
        });

        res.status(201).json({
            success: true,
            message: 'Restaurant created successfully',
            restaurant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// all rest

export const getAllRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find();

        res.status(200).json({
            success: true,
            count: restaurants.length,
            restaurants
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// get single rest

export const getSingleRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        const restaurant = await Restaurant.findById(id);

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });
        }

        res.status(200).json({
            success: true,
            restaurant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// update resturent

export const updateRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        const restaurant = await Restaurant.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Restaurant updated successfully',
            restaurant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// delete

export const deleteRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        const restaurant = await Restaurant.findByIdAndDelete(id);

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Restaurant deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

