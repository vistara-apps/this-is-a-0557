import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import TradingChart from './components/TradingChart'
import OrderBook from './components/OrderBook'
import OrderEntryForm from './components/OrderEntryForm'
import PositionList from './components/PositionList'
import MarketSelector from './components/MarketSelector'
import { generateMockData } from './utils/mockData'

function App() {
  const [selectedMarket, setSelectedMarket] = useState('SOL/USDC')
  const [marketType, setMarketType] = useState('spot') // 'spot' or 'perpetual'
  const [chartData, setChartData] = useState([])
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] })
  const [positions, setPositions] = useState([])
  const [orders, setOrders] = useState([])
  const [marketPrice, setMarketPrice] = useState(50.25)

  useEffect(() => {
    // Initialize mock data
    const mockData = generateMockData()
    setChartData(mockData.chartData)
    setOrderBook(mockData.orderBook)
    setPositions(mockData.positions)
    setOrders(mockData.orders)

    // Simulate real-time price updates
    const interval = setInterval(() => {
      setMarketPrice(prev => {
        const change = (Math.random() - 0.5) * 0.5
        return Math.max(0, prev + change)
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const handlePlaceOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: orderData.type === 'market' ? 'filled' : 'open',
      timestamp: new Date().toISOString(),
    }
    
    setOrders(prev => [newOrder, ...prev])

    // If it's a market order, create a position
    if (orderData.type === 'market') {
      const newPosition = {
        id: Date.now(),
        symbol: selectedMarket,
        side: orderData.side,
        size: parseFloat(orderData.quantity),
        entryPrice: marketPrice,
        currentPrice: marketPrice,
        pnl: 0,
        margin: marketType === 'perpetual' ? (parseFloat(orderData.quantity) * marketPrice) / (orderData.leverage || 1) : null,
        leverage: orderData.leverage || 1,
        liquidationPrice: marketType === 'perpetual' ? marketPrice * (orderData.side === 'buy' ? 0.8 : 1.2) : null,
      }
      setPositions(prev => [newPosition, ...prev])
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Header />
      
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-screen max-h-[calc(100vh-120px)]">
          {/* Left Panel - Market Selector & Order Book */}
          <div className="lg:col-span-1 space-y-6">
            <MarketSelector 
              selectedMarket={selectedMarket}
              setSelectedMarket={setSelectedMarket}
              marketType={marketType}
              setMarketType={setMarketType}
            />
            <OrderBook 
              orderBook={orderBook}
              currentPrice={marketPrice}
            />
          </div>

          {/* Center Panel - Chart */}
          <div className="lg:col-span-2">
            <TradingChart 
              data={chartData}
              selectedMarket={selectedMarket}
              currentPrice={marketPrice}
            />
          </div>

          {/* Right Panel - Order Entry & Positions */}
          <div className="lg:col-span-1 space-y-6">
            <OrderEntryForm 
              selectedMarket={selectedMarket}
              marketType={marketType}
              currentPrice={marketPrice}
              onPlaceOrder={handlePlaceOrder}
            />
            <PositionList 
              positions={positions}
              orders={orders}
              marketType={marketType}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App