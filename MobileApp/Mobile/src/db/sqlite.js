import * as SQLite from 'expo-sqlite';

let db;

export const initDB = async () => {
    db = await SQLite.openDatabaseAsync('warehouse_local.db');
    
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS Products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          barcode TEXT UNIQUE,
          name TEXT,
          category TEXT,
          stock INTEGER DEFAULT 0,
          buy_price REAL DEFAULT 0,
          sell_price REAL DEFAULT 0,
          min_stock INTEGER DEFAULT 5,
          synced INTEGER DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS Transactions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_barcode TEXT,
          type TEXT,
          quantity INTEGER,
          date TEXT,
          synced INTEGER DEFAULT 0
        );
    `);
};

export const getProducts = async () => {
    return await db.getAllAsync('SELECT * FROM Products ORDER BY name ASC');
};

export const getProductByBarcode = async (barcode) => {
    return await db.getFirstAsync('SELECT * FROM Products WHERE barcode = ?', [barcode]);
};

export const insertProduct = async (product) => {
    const result = await db.runAsync(
        `INSERT INTO Products (barcode, name, category, stock, buy_price, sell_price, min_stock, synced) 
         VALUES (?, ?, ?, ?, ?, ?, ?, 0)`,
        [product.barcode, product.name, product.category, product.stock || 0, product.buy_price, product.sell_price, product.min_stock || 5]
    );
    return result.lastInsertRowId;
};

export const insertTransaction = async (transaction) => {
    await db.runAsync(
        `INSERT INTO Transactions (product_barcode, type, quantity, date, synced) VALUES (?, ?, ?, ?, 0)`,
        [transaction.barcode, transaction.type, transaction.quantity, new Date().toISOString()]
    );
    
    const stockChange = transaction.type === 'IN' ? transaction.quantity : -transaction.quantity;
    await db.runAsync(
        `UPDATE Products SET stock = stock + ?, synced = 0 WHERE barcode = ?`,
        [stockChange, transaction.barcode]
    );
    return true;
};

export const clearDB = async () => {
    if (db) {
        await db.execAsync('DROP TABLE IF EXISTS Products; DROP TABLE IF EXISTS Transactions;');
    }
};
