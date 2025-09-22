import React, { createContext, useContext, useState, useEffect } from 'react'

const TradingContext = createContext()

export const useTradingContext = () => {
  const context = useContext(TradingContext)
  if (!context) {
    throw new Error('useTradingContext must be used within a TradingProvider')
  }
  return context
}

// Mock data for demonstration
const mockMarkets = [
  { symbol: 'SOL-PERP', lastPrice: 50500.61, change24h: 2.45, volume24h: '12.5M', type: 'perpetual' },
  { symbol: 'SOL/USDC', lastPrice: 50500.61, change24h: 2.45, volume24h: '8.2M', type: 'spot' },
  { symbol: 'BTC-PERP', lastPrice: 95432.10, change24h: -1.23, volume24h: '45.1M', type: 'perpetual' },
  { symbol: 'ETH-PERP', lastPrice: 3421.85, change24h: 3.67, volume24h: '28.7M', type: 'perpetual' },
]

const mockChartData = Array.from({ length: 100 }, (_, i) => ({
  time: Date.now() - (100 - i) * 60000,
  open: 50000 + Math.random() * 1000,
  high: 50000 + Math.random() * 1500,
  low: 50000 + Math.random() * 500,
  close: 50000 + Math.random() * 1000,
  volume: Math.random() * 1000000,
}))

export const TradingProvider = ({ children }) => {
  const [selectedMarket, setSelectedMarket] = useState(mockMarkets[0])
  const [orders, setOrders] = useState([])
  const [positions, setPositions] = useState([])
  const [orderBook, setOrderBook] = useState({
    bids: Array.from({ length: 20 }, (_, i) => ({
      price: 50500 - i * 0.1,
      size: Math.random() * 10,
      total: Math.random() * 100
    })),
    asks: Array.from({ length: 20 }, (_, i) => ({
      price: 50500 + i * 0.1,
      size: Math.random() * 10,
      total: Math.random() * 100
    }))
  })
  const [chartData, setChartData] = useState(mockChartData)
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update order book
      setOrderBook(prev => ({
        bids: prev.bids.map(bid => ({
          ...bid,
          size: Math.max(0.1, bid.size + (Math.random() - 0.5) * 2)
        })),
        asks: prev.asks.map(ask => ({
          ...ask,
          size: Math.max(0.1, ask.size + (Math.random() - 0.5) * 2)
        }))
      }))

      // Update chart data
      setChartData(prev => {
        const lastCandle = prev[prev.length - 1]
        const newPrice = lastCandle.close + (Math.random() - 0.5) * 100
        const newCandle = {
          time: Date.now(),
          open: lastCandle.close,
          high: Math.max(lastCandle.close, newPrice),
          low: Math.min(lastCandle.close, newPrice),
          close: newPrice,
          volume: Math.random() * 1000000,
        }
        return [...prev.slice(1), newCandle]
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const placeOrder = (orderData) => {
    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      status: 'pending',
      timestamp: new Date().toISOString()
    }
    setOrders(prev => [...prev, newOrder])

    // Simulate order execution after 1-3 seconds
    setTimeout(() => {
      setOrders(prev => 
        prev.map(order => 
          order.id === newOrder.id 
            ? { ...order, status: 'filled' }
            : order
        )
      )

      // Add to positions if perpetual
      if (orderData.type === 'perpetual') {
        const position = {
          id: Date.now().toString(),
          symbol: orderData.symbol,
          side: orderData.side,
          size: orderData.quantity,
          entryPrice: orderData.price || selectedMarket.lastPrice,
          unrealizedPnl: 0,
          margin: orderData.quantity * (orderData.price || selectedMarket.lastPrice) / (orderData.leverage || 1),
          leverage: orderData.leverage || 1
        }
        setPositions(prev => [...prev, position])
      }
    }, Math.random() * 2000 + 1000)
  }

  const connectWallet = () => {
    // Simulate wallet connection
    setWalletConnected(true)
    setWalletAddress('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU')
  }

  const value = {
    markets: mockMarkets,
    selectedMarket,
    setSelectedMarket,
    orders,
    positions,
    orderBook,
    chartData,
    walletConnected,
    walletAddress,
    placeOrder,
    connectWallet
  }

  return <TradingContext.Provider value={value}>{children}</TradingContext.Provider>
}