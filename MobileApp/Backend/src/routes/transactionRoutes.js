const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/TransactionController');

router.post('/', transactionController.processTransaction);
router.get('/', transactionController.getHistory);
router.get('/report', transactionController.getReport);

module.exports = router;
