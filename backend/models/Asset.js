const db = require('../config/database');
const fs = require('fs');
const path = require('path');

class Asset {
  static async findAll() {
    try {
      const [rows] = await db.execute('SELECT * FROM assets ORDER BY created_at DESC');
      return rows;
    } catch (error) {
      console.log('Database unavailable, using fallback data');
      const fallbackData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/fallback_data.json'), 'utf8'));
      return fallbackData.assets;
    }
  }

  static async getPortfolioItems() {
    try {
      const [rows] = await db.execute('SELECT * FROM portfolio_items');
      return rows;
    } catch (error) {
      const fallbackData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/fallback_data.json'), 'utf8'));
      return fallbackData.portfolio_items;
    }
  }

  static async getTransactions() {
    try {
      const [rows] = await db.execute('SELECT * FROM transactions ORDER BY transaction_date DESC');
      return rows;
    } catch (error) {
      const fallbackData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/fallback_data.json'), 'utf8'));
      return fallbackData.transactions;
    }
  }

  static async createTransaction(data) {
    try {
      const [result] = await db.execute(
        'INSERT INTO transactions (asset_id, transaction_type, quantity, price_per_unit, total_amount, fees) VALUES (?, ?, ?, ?, ?, ?)',
        [data.asset_id, data.transaction_type, data.quantity, data.price_per_unit, data.total_amount, data.fees]
      );
      return { id: result.insertId, ...data };
    } catch (error) {
      const fallbackPath = path.join(__dirname, '../data/fallback_data.json');
      const fallbackData = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
      const newTransaction = {
        id: Date.now(),
        ...data,
        transaction_date: new Date().toISOString()
      };
      fallbackData.transactions.unshift(newTransaction);
      fs.writeFileSync(fallbackPath, JSON.stringify(fallbackData, null, 2));
      return newTransaction;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await db.execute('SELECT * FROM assets WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      const fallbackData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/fallback_data.json'), 'utf8'));
      return fallbackData.assets.find(asset => asset.id == id);
    }
  }

  static async create(data) {
    try {
      const { name, symbol, type, current_price, daily_change_percent } = data;
      const [result] = await db.execute(
        'INSERT INTO assets (name, symbol, type, current_price, daily_change_percent) VALUES (?, ?, ?, ?, ?)',
        [name, symbol, type, current_price, daily_change_percent || 0]
      );
      return { id: result.insertId, ...data };
    } catch (error) {
      return { id: Date.now(), ...data };
    }
  }

  static async update(id, data) {
    const { name, symbol, type, current_price, daily_change_percent } = data;
    await db.execute(
      'UPDATE assets SET name = ?, symbol = ?, type = ?, current_price = ?, daily_change_percent = ? WHERE id = ?',
      [name, symbol, type, current_price, daily_change_percent, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    const [result] = await db.execute('DELETE FROM assets WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Asset;