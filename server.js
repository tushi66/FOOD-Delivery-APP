
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import customerRoutes from './routes/customerroutes.js';
import restaurantRoutes from './routes/resturentroutes.js';
import foodRoutes from './routes/foodroutes.js';
import orderRoutes from './routes/orderroutes.js';
import deliveryPartnerRoutes from './routes/deliveryroutes.js';
import errorHandler from './middleware/errorHandler.js';
import pageRoutes from './routes/pageRoutes.js';
import session from 'express-session';


dotenv.config();

const app = express();
app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.json());
app.use(express.static('public'));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use('/api/customers', customerRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/delivery-partners', deliveryPartnerRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/', pageRoutes);

// error handler
app.use(errorHandler);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Food Delivery API is running!'
    });
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 4000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log('Server error:', error.message);
        process.exit(1);
    }
};

startServer();
