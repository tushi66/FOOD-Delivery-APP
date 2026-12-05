const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'Invalid ID format'
        });
    }

    // Duplicate data
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'Duplicate value already exists'
        });
    }

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
};

export default errorHandler;