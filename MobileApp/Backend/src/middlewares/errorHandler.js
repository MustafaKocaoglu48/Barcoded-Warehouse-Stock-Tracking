module.exports = (err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 400;
    res.status(statusCode).json({
        success: false,
        error: err.message || 'Sunucu Hatası!'
    });
};
