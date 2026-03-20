const transactionRepository = require('../repositories/TransactionRepository');
const productRepository = require('../repositories/ProductRepository');

class TransactionService {
    async processTransaction(data) {
        const { product_id, type, quantity } = data;
        
        if (!['IN', 'OUT'].includes(type) || quantity <= 0) {
            throw new Error('Geçersiz işlem tipi veya miktar!');
        }

        const product = await productRepository.findById(product_id);
        if (!product) throw new Error('Ürün bulunamadı!');

        let newStock = product.stock;
        if (type === 'IN') {
            newStock += quantity;
        } else if (type === 'OUT') {
            if (product.stock < quantity) throw new Error('Yetersiz stok!');
            newStock -= quantity;
        }

        const transaction = {
            product_id,
            type,
            quantity,
            date: new Date().toISOString()
        };

        const savedTx = await transactionRepository.create(transaction);
        await productRepository.updateStock(product_id, newStock);

        return { transaction: savedTx, newStock };
    }

    async getHistory() {
        return await transactionRepository.findAll();
    }

    async getReport(dateStr) {
        return await transactionRepository.getDailyReport(dateStr);
    }
}

module.exports = new TransactionService();
