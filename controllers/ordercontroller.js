import Order from '../models/order.js';
import Food from '../models/food.js';
import Restaurant from '../models/resturent.js';
import DeliveryPartner from '../models/delivery.js';

export const createOrder = async (req, res) => {
  try {
    const {
      customer,
      restaurant,
      items,
      deliveryAddress,
      paymentMethod
    } = req.body;

    if ( !customer || !restaurant || !items || items.length === 0 || !deliveryAddress ) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }

    const existingRestaurant = await Restaurant.findById(restaurant);

    if (!existingRestaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const food = await Food.findById(item.food);

      if (!food) {
        return res.status(404).json({
          success: false,
          message: 'Food not found'
        });
      }

      if (!food.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `${food.name} is not available`
        });
      }

      if (food.restaurant.toString() !== restaurant) {
        return res.status(400).json({
          success: false,
          message: 'Food does not belong to this restaurant'
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be a positive integer'
        });
      }

      totalAmount += food.price * quantity;

      orderItems.push({
        food: food._id,
        quantity,
        price: food.price
      });
    }

    const order = await Order.create({
      customer,
      restaurant,
      items: orderItems,
      totalAmount,
      deliveryAddress,
      paymentMethod
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// all orders

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .populate('restaurant', 'name address')
      .populate('items.food', 'name price category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// get single order

export const getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email phone')
      .populate('restaurant', 'name address')
      .populate('items.food', 'name price category');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order fetched successfully',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// order updated


export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const allowedOrderStatuses = [
      'Placed',
      'Preparing',
      'Out for Delivery',
      'Delivered',
      'Cancelled'
    ];

    const allowedPaymentStatuses = [
      'Pending',
      'Paid',
      'Failed'
    ];

    if (!orderStatus && !paymentStatus) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an order or payment status'
      });
    }

    if (
      orderStatus &&
      !allowedOrderStatuses.includes(orderStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status'
      });
    }

    if (
      paymentStatus &&
      !allowedPaymentStatuses.includes(paymentStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status'
      });
    }

    const allowedTransitions = {
      Placed: ['Preparing', 'Cancelled'],
      Preparing: ['Out for Delivery', 'Cancelled'],
      'Out for Delivery': ['Delivered'],
      Delivered: [],
      Cancelled: []
    };

    if (
      orderStatus &&
      !allowedTransitions[order.orderStatus].includes(orderStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: `Cannot change order status from ${order.orderStatus} to ${orderStatus}`
      });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// deketed order

export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//delivery partner

export const assignDeliveryPartner = async (req, res) => {
  try {
    const { deliveryPartnerId } = req.body;

    if (!deliveryPartnerId) {
      return res.status(400).json({
        success: false,
        message: 'Delivery partner ID is required'
      });
    }

    const partner = await DeliveryPartner.findById(deliveryPartnerId);

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: 'Delivery partner not found'
      });
    }

    if (!partner.isActive || !partner.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Delivery partner is not available'
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { deliveryPartner: partner._id },
      { new: true }
    ).populate('deliveryPartner', 'name phone vehicleNumber');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    partner.isAvailable = false;
    await partner.save();

    res.status(200).json({
      success: true,
      message: 'Delivery partner assigned successfully',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// track order

export const trackOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('restaurant', 'name address')
      .populate('deliveryPartner', 'name phone vehicleNumber');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order tracking details fetched successfully',
      tracking: {
        orderId: order._id,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus,
        restaurant: order.restaurant,
        deliveryPartner: order.deliveryPartner,
        updatedAt: order.updatedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// updated order


// get resturent order

export const getRestaurantOrders = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const orders = await Order.find({
      restaurant: restaurantId
    })
      .populate('customer', 'name email phone')
      .populate('items.food', 'name price')
      .populate('deliveryPartner', 'name phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalOrders: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// get coustmer orders

export const getCustomerOrders = async (req, res) => {
  try {
    const { customerId } = req.params;

    const orders = await Order.find({
      customer: customerId
    })
      .populate('restaurant', 'name address')
      .populate('items.food', 'name price')
      .populate('deliveryPartner', 'name phone vehicleNumber')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalOrders: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/// get dilverypartner order


export const getDeliveryPartnerOrders = async (req, res) => {
  try {
    const { deliveryPartnerId } = req.params;

    const orders = await Order.find({
      deliveryPartner: deliveryPartnerId
    })
      .populate('customer', 'name phone address')
      .populate('restaurant', 'name address')
      .populate('items.food', 'name price')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalOrders: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};





