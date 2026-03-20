const { runAsync, getAsync, allAsync } = require('../config/db');

class ProductRepository {
    async create(product) {
        const sql = `INSERT INTO Products (barcode, name, category, stock, buy_price, sell_price, min_stock) 
                     VALUES (?, ?, ?, ?, ?, ?, ?)`;
        const params = [product.barcode, product.name, product.category, product.stock, product.buy_price, product.sell_price, product.min_stock];
        const res = await runAsync(sql, params);
        return { id: res.lastID, ...product };
    }

    async findByBarcode(barcode) {
        return getAsync('SELECT * FROM Products WHERE barcode = ?', [barcode]);
    }

    async findById(id) {
        return getAsync('SELECT * FROM Products WHERE id = ?', [id]);
    }

    async findAll() {
        return allAsync('SELECT * FROM Products ORDER BY name ASC');
    }

    async updateStock(id, newStock) {
        return runAsync('UPDATE Products SET stock = ? WHERE id = ?', [newStock, id]);
    }

    async delete(id) {
        return runAsync('DELETE FROM Products WHERE id = ?', [id]);
    }
}

module.exports = new ProductRepository();
