import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { api, Asset } from '@/services/api'

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']

export function Portfolio() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [portfolioItems, setPortfolioItems] = useState<any[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const [assetsData, portfolioData] = await Promise.all([
          api.getAssets(),
          api.getPortfolioItems()
        ])
        setAssets(assetsData)
        setPortfolioItems(portfolioData)
      } catch (error) {
        console.error('Failed to load portfolio data:', error)
      }
    }
    loadData()
  }, [])

  const totalValue = assets.reduce((sum, asset) => sum + asset.current_price, 0)
  const pieData = assets.map((asset, index) => ({
    name: asset.symbol,
    value: asset.current_price,
    color: COLORS[index % COLORS.length]
  }))

  const chartData = [
    { date: '2024-01-01', value: totalValue * 0.9 },
    { date: '2024-01-02', value: totalValue * 0.95 },
    { date: '2024-01-03', value: totalValue * 0.88 },
    { date: '2024-01-04', value: totalValue * 1.02 },
    { date: '2024-01-05', value: totalValue * 1.05 },
    { date: '2024-01-06', value: totalValue * 0.98 },
    { date: '2024-01-07', value: totalValue }
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-blue-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalValue)}</div>
            <div className="flex items-center gap-1 text-sm text-green-500">
              <TrendingUp className="h-4 w-4" />
              +5.67% (24h)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Best Performer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assets[0]?.symbol || 'N/A'}</div>
            <div className="text-green-500 text-sm">+{assets[0]?.daily_change_percent.toFixed(2) || '0.00'}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assets.length}</div>
            <div className="text-muted-foreground text-sm">Assets</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="holdings">
          <Card>
            <CardHeader>
              <CardTitle>Your Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {asset.symbol.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium">{asset.name}</div>
                        <div className="text-sm text-muted-foreground">{asset.symbol}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(asset.current_price)}</div>
                      <div className="text-sm text-muted-foreground">{asset.type}</div>
                    </div>
                    <div className={`text-sm ${asset.daily_change_percent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatPercentage(asset.daily_change_percent)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">24h Change</div>
                  <div className="text-2xl font-bold text-green-500">+5.67%</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">7d Change</div>
                  <div className="text-2xl font-bold text-green-500">+12.34%</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">30d Change</div>
                  <div className="text-2xl font-bold text-green-500">+28.91%</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Total Assets</div>
                  <div className="text-2xl font-bold">{assets.length}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}