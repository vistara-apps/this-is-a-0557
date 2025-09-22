import React, { useState } from 'react'
import { useTradingContext } from '../contexts/TradingContext'
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react'

const OrderEntry = () => {
  const { selectedMarket, placeOrder, walletConnected } = useTradingContext()
  const [orderType, setOrderType] = useState('limit') // limit, market
  const [side, setSide] = useState('buy') // buy, sell
  const [tradingType, setTradingType] = useState('spot') // spot, perpetual
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [leverage, setLeverage] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!walletConnected) return
    
    const orderData = {
      symbol: selectedMarket.symbol,
      type: tradingType,
      side,
      orderType,
      quantity: parseFloat(quantity),
      price: orderType === 'limit' ? parseFloat(price) : null,
      leverage: tradingType === 'perpetual' ? leverage : 1
    }
    
    placeOrder(orderData)
    
    // Reset form
    setQuantity('')
    if (orderType === 'limit') setPrice('')
  }

  const calculateTotal = () => {
    const qty = parseFloat(quantity) || 0
    const orderPrice = orderType === 'limit' ? parseFloat(price) || 0 : selectedMarket?.lastPrice || 0
    return qty * orderPrice
  }

  const leverageOptions = [1, 2, 5, 10, 20, 50]

  return (
    <div className="h-full bg-surface flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-bg">
        <div className="flex space-x-1 mb-4">
          <button
            onClick={() => setTradingType('spot')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              tradingType === 'spot'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Spot
          </button>
          <button
            onClick={() => setTradingType('perpetual')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              tradingType === 'perpetual'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Perpetual
          </button>
        </div>

        <div className="flex space-x-1">
          <button
            onClick={() => setOrderType('limit')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              orderType === 'limit'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Limit
          </button>
          <button
            onClick={() => setOrderType('market')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              orderType === 'market'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Market
          </button>
        </div>
      </div>

      {/* Order Form */}
      <div className="flex-1 p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Leverage (Perpetual only) */}
          {tradingType === 'perpetual' && (
            <div>
              <label className="block text-xs text-text-secondary mb-2">Leverage</label>
              <div className="flex space-x-1 mb-2">
                {leverageOptions.map((lev) => (
                  <button
                    key={lev}
                    type="button"
                    onClick={() => setLeverage(lev)}
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      leverage === lev
                        ? 'bg-accent text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg border'
                    }`}
                  >
                    {lev}x
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price (Limit orders only) */}
          {orderType === 'limit' && (
            <div>
              <label className="block text-xs text-text-secondary mb-2">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="input-base w-full"
                step="0.01"
              />
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="block text-xs text-text-secondary mb-2">
              Quantity {tradingType === 'perpetual' ? '(Contracts)' : '(Tokens)'}
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0.00"
              className="input-base w-full"
              step="0.01"
            />
          </div>

          {/* Total */}
          <div>
            <label className="block text-xs text-text-secondary mb-2">Total (USDC)</label>
            <div className="input-base bg-bg text-text-secondary">
              {calculateTotal().toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>

          {/* Order Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-4">
            <button
              type="submit"
              onClick={() => setSide('buy')}
              disabled={!walletConnected || !quantity}
              className="bg-green hover:bg-green/90 disabled:bg-green/50 text-white py-3 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Buy {tradingType === 'perpetual' ? 'Long' : ''}</span>
            </button>
            <button
              type="submit"
              onClick={() => setSide('sell')}
              disabled={!walletConnected || !quantity}
              className="bg-red hover:bg-red/90 disabled:bg-red/50 text-white py-3 rounded-md font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <TrendingDown className="w-4 h-4" />
              <span>Sell {tradingType === 'perpetual' ? 'Short' : ''}</span>
            </button>
          </div>

          {!walletConnected && (
            <div className="text-center text-xs text-text-secondary pt-2">
              Connect your wallet to start trading
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default OrderEntry