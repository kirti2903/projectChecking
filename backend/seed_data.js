const pool = require('./config/database');

async function seedDatabase() {
  try {
    // Clear existing data
    await pool.execute('DELETE FROM transactions');
    await pool.execute('DELETE FROM portfolio_items');
    await pool.execute('DELETE FROM asset_history');
    await pool.execute('DELETE FROM portfolio_history');
    await pool.execute('DELETE FROM portfolios');
    await pool.execute('DELETE FROM assets');
    await pool.execute('DELETE FROM users');

    // Insert users
    await pool.execute(`
      INSERT INTO users (username, email, password_hash, first_name, last_name) VALUES
      ('john_doe', 'john@example.com', 'hashed_password_123', 'John', 'Doe'),
      ('jane_smith', 'jane@example.com', 'hashed_password_456', 'Jane', 'Smith')
    `);

    // Insert assets
    await pool.execute(`
      INSERT INTO assets (name, symbol, type, current_price, daily_change_percent) VALUES
      ('Bitcoin', 'BTC', 'crypto', 43250.00000000, 2.45),
      ('Ethereum', 'ETH', 'crypto', 2650.00000000, -1.23),
      ('Binance Coin', 'BNB', 'crypto', 315.80000000, 1.87),
      ('Cardano', 'ADA', 'crypto', 0.48000000, 8.91),
      ('Solana', 'SOL', 'crypto', 98.50000000, -3.45),
      ('Apple Inc.', 'AAPL', 'stock', 175.50000000, 0.85),
      ('Microsoft Corporation', 'MSFT', 'stock', 378.90000000, 1.24),
      ('Tesla Inc.', 'TSLA', 'stock', 250.75000000, -2.15),
      ('SPDR S&P 500 ETF', 'SPY', 'fund', 420.25000000, 0.34),
      ('Invesco QQQ Trust', 'QQQ', 'fund', 385.70000000, 0.89)
    `);

    // Insert portfolios
    await pool.execute(`
      INSERT INTO portfolios (user_id, name, total_value, total_gain_loss, total_gain_loss_percent) VALUES
      (1, 'Main Portfolio', 45678.90000000, 2567.45000000, 5.95)
    `);

    // Insert portfolio items
    await pool.execute(`
      INSERT INTO portfolio_items (asset_id, amount, avg_purchase_price, column_type) VALUES
      (1, 0.50000000, 42000.00000000, 'portfolio'),
      (2, 5.20000000, 2500.00000000, 'portfolio'),
      (6, 100.00000000, 170.00000000, 'portfolio'),
      (3, 0.00000000, 0.00000000, 'watchlist'),
      (4, 0.00000000, 0.00000000, 'suggestions')
    `);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    process.exit();
  }
}

seedDatabase();