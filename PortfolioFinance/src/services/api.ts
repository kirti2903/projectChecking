const API_BASE_URL = 'http://localhost:5000/api'

export interface Asset {
  id: number
  name: string
  symbol: string
  type: 'crypto' | 'stock' | 'fund'
  current_price: number
  daily_change_percent: number
}

export interface Transaction {
  id?: number
  portfolio_id?: number
  asset_id: number
  transaction_type: 'buy' | 'sell'
  quantity: number
  price_per_unit: number
  total_amount: number
  fees: number
  transaction_date?: string
}

export const api = {
  getAssets: async (): Promise<Asset[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/assets`)
      if (!response.ok) throw new Error('Failed to fetch assets')
      return response.json()
    } catch (error) {
      console.error('API Error:', error)
      // Return fallback data
      return [
        { id: 1, name: 'Bitcoin', symbol: 'BTC', type: 'crypto', current_price: 15000.00, daily_change_percent: 2.45 },
        { id: 2, name: 'Ethereum', symbol: 'ETH', type: 'crypto', current_price: 12000.00, daily_change_percent: -1.23 },
        { id: 3, name: 'Cardano', symbol: 'ADA', type: 'crypto', current_price: 8500.00, daily_change_percent: 8.91 },
        { id: 4, name: 'Solana', symbol: 'SOL', type: 'crypto', current_price: 6200.00, daily_change_percent: -3.45 },
        { id: 5, name: 'Apple Inc.', symbol: 'AAPL', type: 'stock', current_price: 4800.00, daily_change_percent: 0.85 },
        { id: 6, name: 'Tesla Inc.', symbol: 'TSLA', type: 'stock', current_price: 3200.00, daily_change_percent: -2.15 }
      ]
    }
  },

  getPortfolioItems: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/portfolio-items`)
      if (!response.ok) throw new Error('Failed to fetch portfolio items')
      return response.json()
    } catch (error) {
      console.error('API Error:', error)
      return []
    }
  },

  createTransaction: async (transaction: Transaction) => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      })
      if (!response.ok) throw new Error('Failed to create transaction')
      return response.json()
    } catch (error) {
      console.error('API Error:', error)
      return { id: Date.now(), ...transaction }
    }
  },

  getTransactions: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`)
      if (!response.ok) throw new Error('Failed to fetch transactions')
      return response.json()
    } catch (error) {
      console.error('API Error:', error)
      return []
    }
  }
}