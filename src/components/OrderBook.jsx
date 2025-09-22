import React, { useState } from 'react'
import { useTradingContext } from '../contexts/TradingContext'
import { MoreHorizontal } from 'lucide-react'

const OrderBook = () => {
  const { orderBook, selectedMarket } = useTradingContext()
  const [precision, setPrecision] = useState(0.1)
  
  const maxTotal = Math.max(
    ...orderBook.bids.map(bid => bid.total),
    ...orderBook.asks.map(ask => ask.total)
  )

  const OrderRow = ({ order, type }) => {
    const percentage = (order.total / maxTotal) * 100
    
    return (
      <div className={`relative flex items-center justify-between py-1 px-2 text-xs font-mono hover:bg-opacity-20 transition-colors ${
        type === 'bid' ? 'hover:bg-green' : 'hover:bg-red'
      }`}>
        {/* Background bar */}
        <div 
          className={`absolute right-0 top-0 h-full opacity-10 ${
            type === 'bid' ? 'bg-green' : 'bg-red'
          }`}
          style={{ width: `${percentage}%` }}
        />
        
        <span className={type === 'bid' ? 'text-green' : 'text-red'}>
          {order.price.toFixed(1)}
        </span>
        <span className="text-text-primary">{order.size.toFixed(2)}</span>
        <span className="text-text-secondary">{order.total.toFixed(0)}</span>
      </div>
    )
  }

  return (
    <div className="h-full bg-surface flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-bg">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-text-primary">Order Book</h3>
          <button className="p-1 hover:bg-bg rounded transition-colors">
            <MoreHorizontal className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
        
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Price</span>
          <span>Size</span>
          <span>Total</span>
        </div>
      </div>

      {/* Order Book Data */}
      <div className="flex-1 overflow-hidden">
        {/* Asks (Sell Orders) */}
        <div className="h-1/2 overflow-y-auto flex flex-col-reverse">
          {orderBook.asks.slice(0, 15).reverse().map((ask, index) => (
            <OrderRow key={`ask-${index}`} order={ask} type="ask" />
          ))}
        </div>

        {/* Spread */}
        <div className="py-2 px-2 bg-bg border-y border-surface">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-secondary">Spread</span>
            <span className="text-text-primary font-mono">
              {(orderBook.asks[0]?.price - orderBook.bids[0]?.price).toFixed(1)}
            </span>
          </div>
        </div>

        {/* Bids (Buy Orders) */}
        <div className="h-1/2 overflow-y-auto">
          {orderBook.bids.slice(0, 15).map((bid, index) => (
            <OrderRow key={`bid-${index}`} order={bid} type="bid" />
          ))}
        </div>
      </div>

      {/* Precision Controls */}
      <div className="p-2 border-t border-bg">
        <div className="flex items-center justify-center space-x-1">
          {[0.01, 0.1, 1, 10].map((p) => (
            <button
              key={p}
              onClick={() => setPrecision(p)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                precision === p
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg'
              }`}
            >
              {p >= 1 ? p.toString() : p.toString()}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrderBook