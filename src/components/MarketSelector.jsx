import React, { useState } from 'react'
import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react'

const MarketSelector = ({ selectedMarket, setSelectedMarket, marketType, setMarketType }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const markets = [
    { symbol: 'SOL/USDC', price: 50.25, change: 2.45, volume: '1.2M' },
    { symbol: 'BTC/USDC', price: 42150.00, change: -1.23, volume: '5.8M' },
    { symbol: 'ETH/USDC', price: 2340.50, change: 3.67, volume: '3.1M' },
    { symbol: 'AVAX/USDC', price: 12.45, change: 1.89, volume: '420K' },
  ]

  const perpetuals = [
    { symbol: 'SOL-PERP', price: 50.35, change: 2.35, funding: 0.0123 },
    { symbol: 'BTC-PERP', price: 42200.00, change: -1.15, funding: -0.0045 },
    { symbol: 'ETH-PERP', price: 2345.00, change: 3.55, funding: 0.0078 },
  ]

  const currentMarkets = marketType === 'spot' ? markets : perpetuals

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Markets</h2>
        <div className="flex bg-surface rounded-md p-1">
          <button 
            onClick={() => setMarketType('spot')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              marketType === 'spot' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Spot
          </button>
          <button 
            onClick={() => setMarketType('perpetual')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              marketType === 'perpetual' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Perpetual
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {currentMarkets.map((market) => (
          <div 
            key={market.symbol}
            onClick={() => setSelectedMarket(market.symbol)}
            className={`p-3 rounded cursor-pointer transition-colors hover:bg-surface ${
              selectedMarket === market.symbol ? 'bg-surface border border-primary' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">{market.symbol}</div>
                <div className="text-xs text-text-secondary">
                  {marketType === 'spot' ? `Vol: ${market.volume}` : `Funding: ${market.funding > 0 ? '+' : ''}${(market.funding * 100).toFixed(4)}%`}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm">${market.price.toLocaleString()}</div>
                <div className={`text-xs flex items-center justify-end ${
                  market.change >= 0 ? 'text-green' : 'text-red'
                }`}>
                  {market.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {market.change >= 0 ? '+' : ''}{market.change}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarketSelector