
import express from 'express';
import Restaurant from '../models/resturent.js';
import Food from '../models/food.js';
import { loginCustomerPage } from '../controllers/customercontroller.js';


const router = express.Router();

// Home Page
router.get('/', (req, res) => {
    res.render('home');
});


// Restaurants Page
router.get('/restaurants', async (req, res) => {
    try {
        const restaurants = await Restaurant.find();

        res.render('restaurants', {
            restaurants
        });

    } catch (error) {
        res.status(500).send('Failed to load restaurants');
    }
});

// food menu page
router.get('/foods', async (req, res) => {
    try {
        const foods = await Food.find()
            .populate('restaurant', 'name');

        res.render('foods', { foods });

    } catch (error) {
        console.log(error);
        res.status(500).send('Failed to load foods');
    }
});

// Login Page
router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', loginCustomerPage);


// Register Page
router.get('/register', (req, res) => {
    res.render('register');
});

// Cart Page
router.get('/cart', (req, res) => {
    res.render('cart');
});

// Order Tracking Page
router.get('/track-order', (req, res) => {
    res.render('track-order');
});

// Customer Profile Page
router.get('/profile', (req, res) => {
    res.render('profile');
});

// My Orders Page
router.get('/my-orders', (req, res) => {
    res.render('my-orders');
});

// Customer Dashboard
router.get('/dashboard', (req, res) => {
    res.render('dashboard');
});


export default router;
