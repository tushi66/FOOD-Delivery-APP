import Food from '../models/food.js';
import Restaurant from '../models/resturent.js';

export const createFood = async (req, res) => {
    try {
        const {
            name,
            restaurant,
            description,
            price,
            category,
            image
        } = req.body;

        // Check required fields
        if (
            !name ||
            !restaurant ||
            !description ||
            price === undefined ||
            !category
        ) {
            return res.status(400).json({
                success: false,
                message: 'All required fields must be provided'
            });
        }

        // Check restaurant exists
        const existingRestaurant = await Restaurant.findById(restaurant);

        if (!existingRestaurant) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });
        }

        // Create food
        const food = await Food.create({
            name,
            restaurant,
            description,
            price,
            category,
            image: req.file ? `/uploads/${req.file.filename}` : ''
        });

        res.status(201).json({
            success: true,
            message: 'Food created successfully',
            food
        });

    } catch (error) {
    console.error('Create Food Error:', error);

    res.status(500).json({
        success: false,
        message: error.message
    });
}
};

// get all food

export const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate(
      'restaurant',
      'name address'
    );

    res.status(200).json({
      success: true,
      message: 'Foods fetched successfully',
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// single food


export const getSingleFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate(
      'restaurant',
      'name address'
    );

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food fetched successfully',
      food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// updated..

export const updateFood = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      image,
      isAvailable
    } = req.body;

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        category,
        image,
        isAvailable
      },
      {
        new: true,
        runValidators: true
      }
    ).populate('restaurant', 'name address');

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food updated successfully',
      food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// deleted... 

export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// serching 

export const searchFoods = async (req, res) => {
  try {
    const { name } = req.query;

    const foods = await Food.find({
      name: { $regex: name || '', $options: 'i' }
    });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// filter

export const filterFoods = async (req, res) => {
  try {
    const { category } = req.query;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Category is required'
      });
    }

    const foods = await Food.find({
      category: { $regex: `^${category}$`, $options: 'i' }
    });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// sorting

export const sortFoods = async (req, res) => {
  try {
    const { sort } = req.query;

    let sortOption = {};

    if (sort === 'low') {
      sortOption = { price: 1 };
    } else if (sort === 'high') {
      sortOption = { price: -1 };
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please use sort=low or sort=high'
      });
    }

    const foods = await Food.find().sort(sortOption);

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// pagination 

export const getFoodsWithPagination = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const foods = await Food.find()
      .skip(skip)
      .limit(limit);

    const totalFoods = await Food.countDocuments();

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalFoods / limit),
      totalFoods,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};







