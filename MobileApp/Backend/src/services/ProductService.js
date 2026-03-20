const productRepository = require('../repositories/ProductRepository');

class ProductService {
    async addProduct(data) {
        const existing = await productRepository.findByBarcode(data.barcode);
        if (existing) throw new Error('Bu barkod zaten sisteme kayıtlı!');
        
        return await productRepository.create({
            barcode: data.barcode,
            name: data.name,
            category: data.category || 'Genel',
            stock: data.stock || 0,
            buy_price: data.buy_price || 0,
            sell_price: data.sell_price || 0,
            min_stock: data.min_stock || 5
        });
    }

    async getProducts() {
        return await productRepository.findAll();
    }

    async getProductByBarcode(barcode) {
        const product = await productRepository.findByBarcode(barcode);
        if (!product) throw new Error('Ürün bulunamadı!');
        return product;
    }

    async updateStock(id, newStock) {
        return await productRepository.updateStock(id, newStock);
    }
}

module.exports = new ProductService();
