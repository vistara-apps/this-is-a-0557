import React from 'react'
import { useTradingContext } from '../contexts/TradingContext'
import { Star, TrendingUp, TrendingDown } from 'lucide-react'

const MarketList = () => {
  const { markets, selectedMarket, setSelectedMarket } = useTradingContext()

  return (
    <div className="h-full bg-surface">
      <div className="p-4 border-b border-bg">
        <h3 className="text-sm font-semibold text-text-primary mb-3">Markets</h3>
        <div className="flex space-x-2">
          <button className="text-xs px-2 py-1 bg-primary text-white rounded">All</button>
          <button className="text-xs px-2 py-1 text-text-secondary hover:text-text-primary">Perp</button>
          <button className="text-xs px-2 py-1 text-text-secondary hover:text-text-primary">Spot</button>
        </div>
      </div>
      
      <div className="overflow-y-auto">
        {markets.map((market) => (
          <div
            key={market.symbol}
            onClick={() => setSelectedMarket(market)}
            className={`p-3 cursor-pointer border-b border-bg hover:bg-bg transition-colors ${
              selectedMarket?.symbol === market.symbol ? 'bg-bg' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-text-primary">{market.symbol}</span>
                {market.type === 'perpetual' && (
                  <span className="text-xs bg-accent/20 text-accent px-1 rounded">PERP</span>
                )}
              </div>
              <Star className="w-3 h-3 text-text-secondary hover:text-yellow-500 cursor-pointer" />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-text-primary">
                ${market.lastPrice.toLocaleString()}
              </span>
              <div className={`flex items-center space-x-1 text-xs ${
                market.change24h >= 0 ? 'text-green' : 'text-red'
              }`}>
                {market.change24h >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{market.change24h > 0 ? '+' : ''}{market.change24h}%</span>
              </div>
            </div>
            
            <div className="text-xs text-text-secondary mt-1">
              Vol: {market.volume24h}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarketList