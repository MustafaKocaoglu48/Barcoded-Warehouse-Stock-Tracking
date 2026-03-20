const productService = require('../services/ProductService');

exports.addProduct = async (req, res, next) => {
    try {
        const product = await productService.addProduct(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

exports.getProducts = async (req, res, next) => {
    try {
        const products = await productService.getProducts();
        res.json({ success: true, data: products });
    } catch (error) {
        next(error);
    }
};

exports.getProductByBarcode = async (req, res, next) => {
    try {
        const product = await productService.getProductByBarcode(req.params.barcode);
        res.json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};
