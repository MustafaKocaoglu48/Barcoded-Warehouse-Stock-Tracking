const { runAsync, allAsync } = require('../config/db');

class TransactionRepository {
    async create(transaction) {
        const sql = `INSERT INTO Transactions (product_id, type, quantity, date) VALUES (?, ?, ?, ?)`;
        const params = [transaction.product_id, transaction.type, transaction.quantity, transaction.date];
        const res = await runAsync(sql, params);
        return { id: res.lastID, ...transaction };
    }

    async findAll() {
        return allAsync(`
            SELECT t.*, p.name as product_name, p.barcode 
            FROM Transactions t 
            JOIN Products p ON t.product_id = p.id 
            ORDER BY t.date DESC
        `);
    }

    async getDailyReport(dateStr) {
        // dateStr example: '2023-10-25'
        return allAsync(`
            SELECT type, SUM(quantity) as total_quantity 
            FROM Transactions 
            WHERE date LIKE ? 
            GROUP BY type
        `, [dateStr + '%']);
    }
}

module.exports = new TransactionRepository();
