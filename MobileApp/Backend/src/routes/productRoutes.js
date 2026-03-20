const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController');

router.post('/', productController.addProduct);
router.get('/', productController.getProducts);
router.get('/:barcode', productController.getProductByBarcode);

module.exports = router;
