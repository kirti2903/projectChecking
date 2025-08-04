import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency } from '@/lib/utils'
import { api, Asset } from '@/services/api'

interface Transaction {
  type: 'buy' | 'sell'
  symbol: string
  name: string
  amount: number
  price: number
  total: number
  fee: number
}

interface TradeProps {
  onTransaction: (transaction: Transaction) => void
}

export function Trade({ onTransaction }: TradeProps) {
  const [assets, setAssets] = useState<Asset[]>([])
  const [selectedCoin, setSelectedCoin] = useState<Asset | null>(null)
  const [amount, setAmount] = useState('')
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy')
  const [alertMessage, setAlertMessage] = useState('')

  useEffect(() => {
    const loadAssets = async () => {
      try {
        const data = await api.getAssets()
        setAssets(data)
        if (data.length > 0) setSelectedCoin(data[0])
      } catch (error) {
        console.error('Failed to load assets:', error)
      }
    }
    loadAssets()
  }, [])

  const estimatedTotal = selectedCoin ? parseFloat(amount || '0') * selectedCoin.current_price : 0
  const tradingFee = estimatedTotal * 0.001

  const handleTrade = async () => {
    const amountNum = parseFloat(amount)
    if (!amountNum || amountNum <= 0) {
      setAlertMessage('Please enter a valid amount')
      setTimeout(() => setAlertMessage(''), 3000)
      return
    }

    if (!selectedCoin) return

    const transaction: Transaction = {
      type: orderType,
      symbol: selectedCoin.symbol,
      name: selectedCoin.name,
      amount: amountNum,
      price: selectedCoin.current_price,
      total: estimatedTotal,
      fee: tradingFee
    }

    try {
      await api.createTransaction({
        asset_id: selectedCoin.id,
        transaction_type: orderType,
        quantity: amountNum,
        price_per_unit: selectedCoin.current_price,
        total_amount: estimatedTotal,
        fees: tradingFee
      })
    } catch (error) {
      console.error('Failed to save transaction:', error)
    }

    onTransaction(transaction)
    setAmount('')
    setAlertMessage(`${orderType === 'buy' ? 'Bought' : 'Sold'} ${amountNum} ${selectedCoin.symbol} successfully!`)
    setTimeout(() => setAlertMessage(''), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Trade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={orderType} onValueChange={(value) => setOrderType(value as 'buy' | 'sell')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
                  Buy
                </TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
                  Sell
                </TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Asset</label>
                  <select 
                    className="w-full p-2 border rounded-md bg-background"
                    value={selectedCoin?.id || ''}
                    onChange={(e) => {
                      const coin = assets.find(c => c.id.toString() === e.target.value)
                      if (coin) setSelectedCoin(coin)
                    }}
                  >
                    {assets.map((coin) => (
                      <option key={coin.id} value={coin.id}>
                        {coin.name} ({coin.symbol})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount ({selectedCoin?.symbol})</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Price per {selectedCoin?.symbol}:</span>
                    <span className="font-medium">{selectedCoin ? formatCurrency(selectedCoin.current_price) : '$0.00'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Estimated Total:</span>
                    <span className="font-medium">{formatCurrency(estimatedTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Trading Fee (0.1%):</span>
                    <span className="font-medium">{formatCurrency(tradingFee)}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-green-500 hover:bg-green-600" 
                  size="lg"
                  onClick={handleTrade}
                >
                  Buy {selectedCoin?.symbol || 'Asset'}
                </Button>
                
                {alertMessage && orderType === 'buy' && (
                  <div className={`text-center text-sm p-2 rounded ${alertMessage.includes('successfully') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                    {alertMessage}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="sell" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Asset</label>
                  <select 
                    className="w-full p-2 border rounded-md bg-background"
                    value={selectedCoin?.id || ''}
                    onChange={(e) => {
                      const coin = assets.find(c => c.id.toString() === e.target.value)
                      if (coin) setSelectedCoin(coin)
                    }}
                  >
                    {assets.map((coin) => (
                      <option key={coin.id} value={coin.id}>
                        {coin.name} ({coin.symbol})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount ({selectedCoin?.symbol})</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Price per {selectedCoin?.symbol}:</span>
                    <span className="font-medium">{selectedCoin ? formatCurrency(selectedCoin.current_price) : '$0.00'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Estimated Total:</span>
                    <span className="font-medium">{formatCurrency(estimatedTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Trading Fee (0.1%):</span>
                    <span className="font-medium">{formatCurrency(tradingFee)}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-red-500 hover:bg-red-600" 
                  size="lg"
                  onClick={handleTrade}
                >
                  Sell {selectedCoin?.symbol || 'Asset'}
                </Button>
                
                {alertMessage && orderType === 'sell' && (
                  <div className={`text-center text-sm p-2 rounded ${alertMessage.includes('successfully') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                    {alertMessage}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Book</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center text-sm font-medium text-muted-foreground">
                {selectedCoin?.name} ({selectedCoin?.symbol})
              </div>
              
              <div className="space-y-2">
                <div className="text-sm font-medium text-red-500">Sell Orders</div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-red-500">{selectedCoin ? formatCurrency(selectedCoin.current_price * (1 + (i + 1) * 0.001)) : '$0.00'}</span>
                    <span>{(Math.random() * 10).toFixed(3)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-b py-2 text-center">
                <div className="text-lg font-bold">{selectedCoin ? formatCurrency(selectedCoin.current_price) : '$0.00'}</div>
                <div className="text-sm text-muted-foreground">Current Price</div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-green-500">Buy Orders</div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-green-500">{selectedCoin ? formatCurrency(selectedCoin.current_price * (1 - (i + 1) * 0.001)) : '$0.00'}</span>
                    <span>{(Math.random() * 10).toFixed(3)}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Trades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
              <div>Time</div>
              <div>Type</div>
              <div>Amount</div>
              <div>Price</div>
            </div>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 text-sm py-2">
                <div>{new Date(Date.now() - i * 60000).toLocaleTimeString()}</div>
                <div className={Math.random() > 0.5 ? 'text-green-500' : 'text-red-500'}>
                  {Math.random() > 0.5 ? 'Buy' : 'Sell'}
                </div>
                <div>{(Math.random() * 5).toFixed(4)} {selectedCoin?.symbol}</div>
                <div>{selectedCoin ? formatCurrency(selectedCoin.current_price * (0.99 + Math.random() * 0.02)) : '$0.00'}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}