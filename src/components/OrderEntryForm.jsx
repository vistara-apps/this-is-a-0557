import React, { useState } from 'react'
import { Calculator } from 'lucide-react'

const OrderEntryForm = ({ selectedMarket, marketType, currentPrice, onPlaceOrder }) => {
  const [orderType, setOrderType] = useState('limit')
  const [side, setSide] = useState('buy')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [leverage, setLeverage] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!quantity) return

    const orderData = {
      type: orderType,
      side,
      quantity,
      price: orderType === 'market' ? currentPrice : price,
      leverage: marketType === 'perpetual' ? leverage : 1,
      symbol: selectedMarket
    }

    onPlaceOrder(orderData)
    
    // Reset form
    setQuantity('')
    setPrice('')
  }

  const total = quantity && price ? (parseFloat(quantity) * parseFloat(price || currentPrice)).toFixed(2) : '0.00'
  const margin = marketType === 'perpetual' && quantity && price ? 
    ((parseFloat(quantity) * parseFloat(price || currentPrice)) / leverage).toFixed(2) : '0.00'

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Place Order</h3>
        <div className="text-xs text-text-secondary">{selectedMarket}</div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Order Type Toggle */}
        <div className="flex bg-surface rounded-md p-1">
          <button 
            type="button"
            onClick={() => setOrderType('limit')}
            className={`flex-1 py-2 text-sm rounded transition-colors ${
              orderType === 'limit' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Limit
          </button>
          <button 
            type="button"
            onClick={() => setOrderType('market')}
            className={`flex-1 py-2 text-sm rounded transition-colors ${
              orderType === 'market' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Market
          </button>
        </div>

        {/* Leverage Slider (Perpetuals only) */}
        {marketType === 'perpetual' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-secondary">Leverage</label>
              <span className="text-sm font-mono">{leverage}x</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={leverage}
              onChange={(e) => setLeverage(parseInt(e.target.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-text-secondary mt-1">
              <span>1x</span>
              <span>20x</span>
            </div>
          </div>
        )}

        {/* Price Input (Limit orders only) */}
        {orderType === 'limit' && (
          <div>
            <label className="block text-sm text-text-secondary mb-2">Price (USDC)</label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="input-field w-full"
              placeholder={currentPrice.toFixed(2)}
            />
          </div>
        )}

        {/* Quantity Input */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            Quantity ({selectedMarket.split('/')[0]})
          </label>
          <input
            type="number"
            step="0.0001"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="input-field w-full"
            placeholder="0.0000"
          />
        </div>

        {/* Order Summary */}
        <div className="space-y-2 py-2 border-t border-surface">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Total:</span>
            <span className="font-mono">${total} USDC</span>
          </div>
          {marketType === 'perpetual' && (
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Margin:</span>
              <span className="font-mono">${margin} USDC</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Fee:</span>
            <span className="font-mono">$0.05 USDC</span>
          </div>
        </div>

        {/* Buy/Sell Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="submit"
            onClick={() => setSide('buy')}
            className="py-3 bg-green hover:bg-green/90 text-white rounded font-medium transition-colors"
          >
            Buy {selectedMarket.split('/')[0]}
          </button>
          <button
            type="submit"
            onClick={() => setSide('sell')}
            className="py-3 bg-red hover:bg-red/90 text-white rounded font-medium transition-colors"
          >
            Sell {selectedMarket.split('/')[0]}
          </button>
        </div>
      </form>
    </div>
  )
}

export default OrderEntryForm