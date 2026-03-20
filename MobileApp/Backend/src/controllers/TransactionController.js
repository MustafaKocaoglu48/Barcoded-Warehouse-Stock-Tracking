const transactionService = require('../services/TransactionService');

exports.processTransaction = async (req, res, next) => {
    try {
        const result = await transactionService.processTransaction(req.body);
        res.status(201).json({ success: true, data: result });
    } catch (error) {
        next(error);
    }
};

exports.getHistory = async (req, res, next) => {
    try {
        const history = await transactionService.getHistory();
        res.json({ success: true, data: history });
    } catch (error) {
        next(error);
    }
};

exports.getReport = async (req, res, next) => {
    try {
        const { date } = req.query; // e.g. '2023-10-25'
        const report = await transactionService.getReport(date || new Date().toISOString().split('T')[0]);
        res.json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};
