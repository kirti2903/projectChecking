import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { Search, TrendingUp, TrendingDown } from 'lucide-react'
import { api, Asset } from '@/services/api'

interface MarketProps {
  onTradeClick?: (asset: Asset) => void
}

export function Market({ onTradeClick }: MarketProps) {
  const [assets, setAssets] = useState<Asset[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const loadAssets = async () => {
      try {
        const data = await api.getAssets()
        setAssets(data)
      } catch (error) {
        console.error('Failed to load market data:', error)
      }
    }
    loadAssets()
  }, [])

  const filteredAssets = assets.filter(asset =>
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Market Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-6 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
              <div>Asset</div>
              <div>Price</div>
              <div>24h Change</div>
              <div>Type</div>
              <div>Symbol</div>
              <div>Action</div>
            </div>

            {filteredAssets.map((asset) => (
              <div key={asset.id} className="grid grid-cols-6 gap-4 items-center py-3 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    {asset.symbol.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{asset.name}</div>
                    <div className="text-sm text-muted-foreground">{asset.symbol}</div>
                  </div>
                </div>

                <div className="font-medium">
                  {formatCurrency(asset.current_price)}
                </div>

                <div className={`flex items-center gap-1 ${asset.daily_change_percent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {asset.daily_change_percent >= 0 ? 
                    <TrendingUp className="h-4 w-4" /> : 
                    <TrendingDown className="h-4 w-4" />
                  }
                  {formatPercentage(asset.daily_change_percent)}
                </div>

                <div className="text-sm">
                  <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground capitalize">
                    {asset.type}
                  </span>
                </div>

                <div className="font-mono text-sm">
                  {asset.symbol}
                </div>

                <div>
                  <button 
                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm"
                    onClick={() => onTradeClick?.(asset)}
                  >
                    Trade
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}