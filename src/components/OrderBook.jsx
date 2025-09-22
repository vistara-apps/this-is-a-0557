import React from 'react'

const OrderBook = ({ orderBook, currentPrice }) => {
  const formatPrice = (price) => price.toFixed(2)
  const formatSize = (size) => size.toFixed(4)

  return (
    <div className="trading-card p-4 h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Order Book</h3>
        <div className="text-xs text-text-secondary">Price | Size | Total</div>
      </div>

      <div className="h-full flex flex-col">
        {/* Asks (Sell Orders) */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-1">
            {orderBook.asks.slice(0, 8).reverse().map((order, index) => (
              <div key={index} className="grid grid-cols-3 gap-2 text-xs font-mono">
                <span className="text-red">{formatPrice(order.price)}</span>
                <span className="text-text-secondary text-right">{formatSize(order.size)}</span>
                <span className="text-text-secondary text-right">{formatSize(order.total)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Price */}
        <div className="py-2 border-y border-surface">
          <div className="text-center">
            <div className="text-lg font-mono font-bold text-green">
              ${formatPrice(currentPrice)}
            </div>
            <div className="text-xs text-text-secondary">Last Price</div>
          </div>
        </div>

        {/* Bids (Buy Orders) */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-1 mt-2">
            {orderBook.bids.slice(0, 8).map((order, index) => (
              <div key={index} className="grid grid-cols-3 gap-2 text-xs font-mono">
                <span className="text-green">{formatPrice(order.price)}</span>
                <span className="text-text-secondary text-right">{formatSize(order.size)}</span>
                <span className="text-text-secondary text-right">{formatSize(order.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderBook