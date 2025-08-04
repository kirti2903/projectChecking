-- Enhanced Portfolio Finance Database with More Data

USE portfolio_finance;

-- Clear existing data
DELETE FROM transactions;
DELETE FROM portfolio_items;
DELETE FROM asset_history;
DELETE FROM portfolio_history;
DELETE FROM portfolios;
DELETE FROM assets;
DELETE FROM users;

-- Insert sample users
INSERT INTO users (username, email, password_hash, first_name, last_name) VALUES
('john_doe', 'john@example.com', 'hashed_password_123', 'John', 'Doe'),
('jane_smith', 'jane@example.com', 'hashed_password_456', 'Jane', 'Smith');

-- Insert comprehensive assets data
INSERT INTO assets (name, symbol, type, current_price, daily_change_percent) VALUES
-- Cryptocurrencies
('Bitcoin', 'BTC', 'crypto', 43250.00000000, 2.45),
('Ethereum', 'ETH', 'crypto', 2650.00000000, -1.23),
('Binance Coin', 'BNB', 'crypto', 315.80000000, 1.87),
('Cardano', 'ADA', 'crypto', 0.48000000, 8.91),
('Solana', 'SOL', 'crypto', 98.50000000, -3.45),
('Polkadot', 'DOT', 'crypto', 7.25000000, 4.12),
('Chainlink', 'LINK', 'crypto', 14.80000000, -0.95),
('Litecoin', 'LTC', 'crypto', 92.30000000, 1.56),

-- Stocks
('Apple Inc.', 'AAPL', 'stock', 175.50000000, 0.85),
('Microsoft Corporation', 'MSFT', 'stock', 378.90000000, 1.24),
('Tesla Inc.', 'TSLA', 'stock', 250.75000000, -2.15),
('Amazon.com Inc.', 'AMZN', 'stock', 145.20000000, 0.67),
('Alphabet Inc.', 'GOOGL', 'stock', 138.45000000, -0.34),
('Meta Platforms Inc.', 'META', 'stock', 485.60000000, 2.89),
('NVIDIA Corporation', 'NVDA', 'stock', 875.30000000, 3.45),
('Netflix Inc.', 'NFLX', 'stock', 445.80000000, -1.67),

-- ETFs/Funds
('SPDR S&P 500 ETF', 'SPY', 'fund', 420.25000000, 0.34),
('Invesco QQQ Trust', 'QQQ', 'fund', 385.70000000, 0.89),
('Vanguard Total Stock Market', 'VTI', 'fund', 235.40000000, 0.45),
('iShares Core S&P 500 ETF', 'IVV', 'fund', 420.15000000, 0.32),
('Vanguard FTSE Developed Markets', 'VEA', 'fund', 48.90000000, -0.12);

-- Insert portfolios
INSERT INTO portfolios (user_id, name, total_value, total_gain_loss, total_gain_loss_percent) VALUES
(1, 'Main Portfolio', 45678.90000000, 2567.45000000, 5.95),
(1, 'Crypto Portfolio', 28450.30000000, 1890.20000000, 7.12),
(2, 'Conservative Portfolio', 67890.50000000, 3245.80000000, 5.02);

-- Insert portfolio items
INSERT INTO portfolio_items (asset_id, amount, avg_purchase_price, column_type) VALUES
-- Main portfolio holdings
(1, 0.50000000, 42000.00000000, 'portfolio'),  -- BTC
(2, 5.20000000, 2500.00000000, 'portfolio'),   -- ETH
(9, 100.00000000, 170.00000000, 'portfolio'),  -- AAPL
(10, 50.00000000, 350.00000000, 'portfolio'),  -- MSFT
(17, 25.00000000, 400.00000000, 'portfolio'),  -- SPY

-- Watchlist items
(3, 0.00000000, 0.00000000, 'watchlist'),      -- BNB
(11, 0.00000000, 0.00000000, 'watchlist'),     -- TSLA
(15, 0.00000000, 0.00000000, 'watchlist'),     -- NVDA

-- Suggestions
(4, 0.00000000, 0.00000000, 'suggestions'),    -- ADA
(5, 0.00000000, 0.00000000, 'suggestions'),    -- SOL
(12, 0.00000000, 0.00000000, 'suggestions');   -- AMZN

-- Insert asset history (last 7 days)
INSERT INTO asset_history (asset_id, price, recorded_date) VALUES
-- Bitcoin price history
(1, 42000.00000000, '2024-01-01'),
(1, 43200.00000000, '2024-01-02'),
(1, 41800.00000000, '2024-01-03'),
(1, 44500.00000000, '2024-01-04'),
(1, 45200.00000000, '2024-01-05'),
(1, 44800.00000000, '2024-01-06'),
(1, 43250.00000000, '2024-01-07'),

-- Ethereum price history
(2, 2400.00000000, '2024-01-01'),
(2, 2550.00000000, '2024-01-02'),
(2, 2480.00000000, '2024-01-03'),
(2, 2620.00000000, '2024-01-04'),
(2, 2680.00000000, '2024-01-05'),
(2, 2640.00000000, '2024-01-06'),
(2, 2650.00000000, '2024-01-07');

-- Insert portfolio history
INSERT INTO portfolio_history (portfolio_id, total_value, total_gain_loss, total_gain_loss_percent, recorded_date) VALUES
(1, 42000.00000000, 1200.00000000, 2.94, '2024-01-01'),
(1, 43500.00000000, 1800.00000000, 4.31, '2024-01-02'),
(1, 41200.00000000, 900.00000000, 2.23, '2024-01-03'),
(1, 44800.00000000, 2100.00000000, 4.92, '2024-01-04'),
(1, 46200.00000000, 2400.00000000, 5.48, '2024-01-05'),
(1, 45100.00000000, 2200.00000000, 5.12, '2024-01-06'),
(1, 45678.90000000, 2567.45000000, 5.95, '2024-01-07');

-- Insert sample transactions
INSERT INTO transactions (portfolio_id, asset_id, transaction_type, quantity, price_per_unit, total_amount, fees) VALUES
(1, 1, 'buy', 0.25000000, 42000.00000000, 10500.00000000, 10.50),
(1, 1, 'buy', 0.25000000, 42000.00000000, 10500.00000000, 10.50),
(1, 2, 'buy', 2.00000000, 2500.00000000, 5000.00000000, 5.00),
(1, 2, 'buy', 3.20000000, 2500.00000000, 8000.00000000, 8.00),
(1, 9, 'buy', 50.00000000, 170.00000000, 8500.00000000, 8.50),
(1, 9, 'buy', 50.00000000, 170.00000000, 8500.00000000, 8.50),
(1, 10, 'buy', 25.00000000, 350.00000000, 8750.00000000, 8.75),
(1, 10, 'buy', 25.00000000, 350.00000000, 8750.00000000, 8.75),
(1, 2, 'sell', 1.00000000, 2600.00000000, 2600.00000000, 2.60);