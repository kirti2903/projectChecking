import { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { Sidebar } from '@/components/Sidebar'
import { Portfolio } from '@/components/Portfolio'
import { Market } from '@/components/Market'
import { Trade } from '@/components/Trade'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

interface Transaction {
  id: string
  type: 'buy' | 'sell'
  symbol: string
  name: string
  amount: number
  price: number
  total: number
  fee: number
  timestamp: Date
}

function App() {
  const [activeTab, setActiveTab] = useState('portfolio')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [userSettings, setUserSettings] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    notifications: true,
    darkMode: false
  })

  useEffect(() => {
    const loadData = async () => {
      // Load from localStorage first
      const saved = localStorage.getItem('transactions')
      if (saved) {
        setTransactions(JSON.parse(saved).map((tx: any) => ({
          ...tx,
          timestamp: new Date(tx.timestamp)
        })))
      }
      
      // Load user settings
      const savedSettings = localStorage.getItem('userSettings')
      if (savedSettings) {
        setUserSettings(JSON.parse(savedSettings))
      }
    }
    loadData()
  }, [])

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      timestamp: new Date()
    }
    const updatedTransactions = [newTransaction, ...transactions]
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleUserClick = () => {
    setActiveTab('settings')
  }

  const updateUserSettings = (newSettings: typeof userSettings) => {
    setUserSettings(newSettings)
    localStorage.setItem('userSettings', JSON.stringify(newSettings))
  }



  const renderContent = () => {
    switch (activeTab) {
      case 'portfolio':
        return <Portfolio />
      case 'market':
        return <Market onTradeClick={(asset) => {
          setActiveTab('trade')
          // You can store selected asset in state if needed
        }} />
      case 'trade':
        return <Trade onTransaction={addTransaction} />
      case 'history':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No transactions yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-7 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                    <div>Date</div>
                    <div>Type</div>
                    <div>Asset</div>
                    <div>Amount</div>
                    <div>Price</div>
                    <div>Fee</div>
                    <div>Total</div>
                  </div>
                  {transactions.map((tx) => (
                    <div key={tx.id} className="grid grid-cols-7 gap-4 text-sm py-2 border-b">
                      <div>{tx.timestamp.toLocaleDateString()}</div>
                      <div className={tx.type === 'buy' ? 'text-green-500' : 'text-red-500'}>
                        {tx.type.toUpperCase()}
                      </div>
                      <div>{tx.name} ({tx.symbol})</div>
                      <div>{tx.amount.toFixed(6)}</div>
                      <div>{formatCurrency(tx.price)}</div>
                      <div>{formatCurrency(tx.fee)}</div>
                      <div>{formatCurrency(tx.total)}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )
      case 'settings':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Profile</h3>
                <div className="grid gap-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <input 
                      className="w-full p-2 border rounded-md bg-background mt-1"
                      value={userSettings.name}
                      onChange={(e) => updateUserSettings({...userSettings, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <input 
                      className="w-full p-2 border rounded-md bg-background mt-1"
                      value={userSettings.email}
                      onChange={(e) => updateUserSettings({...userSettings, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Preferences</h3>
                <div className="flex items-center justify-between">
                  <span>Email Notifications</span>
                  <input 
                    type="checkbox" 
                    checked={userSettings.notifications}
                    onChange={(e) => updateUserSettings({...userSettings, notifications: e.target.checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span>Dark Mode</span>
                  <input 
                    type="checkbox" 
                    checked={userSettings.darkMode}
                    onChange={(e) => updateUserSettings({...userSettings, darkMode: e.target.checked})}
                  />
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <button 
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
                  onClick={() => {
                    localStorage.clear()
                    setTransactions([])
                    alert('All data cleared!')
                  }}
                >
                  Clear All Data
                </button>
              </div>
            </CardContent>
          </Card>
        )
      default:
        return <Portfolio />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header 
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)} 
        onSearch={handleSearch}
        onUserClick={handleUserClick}
      />
      

      <div className="flex">
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          isOpen={sidebarOpen}
        />
        
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden" 
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <main className="flex-1 p-6 md:ml-0">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App