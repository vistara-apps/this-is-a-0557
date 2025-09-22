export const generateMockData = () => {
  // Generate mock chart data
  const chartData = []
  let basePrice = 50
  for (let i = 0; i < 100; i++) {
    const change = (Math.random() - 0.5) * 2
    basePrice = Math.max(40, Math.min(60, basePrice + change))
    chartData.push({
      time: new Date(Date.now() - (100 - i) * 60000).toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      price: basePrice,
      volume: Math.random() * 1000000
    })
  }

  // Generate mock order book
  const generateOrderBookSide = (basePrice, isBid = true) => {
    const orders = []
    let total = 0
    for (let i = 0; i < 15; i++) {
      const priceOffset = (i + 1) * 0.01
      const price = isBid ? basePrice - priceOffset : basePrice + priceOffset
      const size = Math.random() * 10 + 1
      total += size
      orders.push({
        price,
        size,
        total
      })
    }
    return orders
  }

  const orderBook = {
    bids: generateOrderBookSide(50, true),
    asks: generateOrderBookSide(50, false)
  }

  // Generate mock positions
  const positions = [
    {
      id: 1,
      symbol: 'SOL/USDC',
      side: 'buy',
      size: 10.5,
      entryPrice: 49.80,
      currentPrice: 50.25,
      pnl: 4.73,
      margin: 250.00,
      leverage: 2,
      liquidationPrice: 37.35
    }
  ]

  // Generate mock orders
  const orders = [
    {
      id: 1,
      symbol: 'SOL/USDC',
      side: 'buy',
      type: 'limit',
      quantity: 5.0,
      price: 49.50,
      status: 'open',
      timestamp: new Date(Date.now() - 300000).toISOString()
    }
  ]

  return {
    chartData,
    orderBook,
    positions,
    orders
  }
}