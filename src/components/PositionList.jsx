import React, { useState } from 'react'
import { X, TrendingUp, TrendingDown } from 'lucide-react'

const PositionList = ({ positions, orders, marketType }) => {
  const [activeTab, setActiveTab] = useState('positions')

  const formatPnL = (pnl) => {
    const sign = pnl >= 0 ? '+' : ''
    const color = pnl >= 0 ? 'text-green' : 'text-red'
    return <span className={color}>{sign}${pnl.toFixed(2)}</span>
  }

  return (
    <div className="trading-card p-4 h-96">
      <div className="flex items-center justify-between mb-4">
        <div className="flex bg-surface rounded-md p-1">
          <button 
            onClick={() => setActiveTab('positions')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              activeTab === 'positions' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Positions
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              activeTab === 'orders' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Orders
          </button>
        </div>
      </div>

      <div className="h-full overflow-y-auto">
        {activeTab === 'positions' ? (
          <div className="space-y-2">
            {positions.length === 0 ? (
              <div className="text-center text-text-secondary py-8">
                <TrendingUp size={32} className="mx-auto mb-2 opacity-50" />
                <p>No open positions</p>
              </div>
            ) : (
              positions.map((position) => (
                <div key={position.id} className="p-3 bg-surface rounded border border-surface hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm">{position.symbol}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        position.side === 'buy' ? 'bg-green/20 text-green' : 'bg-red/20 text-red'
                      }`}>
                        {position.side === 'buy' ? 'Long' : 'Short'}
                      </span>
                    </div>
                    <button className="text-text-secondary hover:text-red transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-text-secondary">Size:</span>
                      <span className="font-mono ml-1">{position.size}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Entry:</span>
                      <span className="font-mono ml-1">${position.entryPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Current:</span>
                      <span className="font-mono ml-1">${position.currentPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">PnL:</span>
                      <span className="font-mono ml-1">{formatPnL(position.pnl)}</span>
                    </div>
                    {position.leverage > 1 && (
                      <>
                        <div>
                          <span className="text-text-secondary">Leverage:</span>
                          <span className="font-mono ml-1">{position.leverage}x</span>
                        </div>
                        <div>
                          <span className="text-text-secondary">Margin:</span>
                          <span className="font-mono ml-1">${position.margin.toFixed(2)}</span>
                        </div>
                      </>
                    )}
                    {position.liquidationPrice && (
                      <div className="col-span-2">
                        <span className="text-text-secondary">Liquidation:</span>
                        <span className="font-mono ml-1 text-red">${position.liquidationPrice.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {orders.length === 0 ? (
              <div className="text-center text-text-secondary py-8">
                <TrendingDown size={32} className="mx-auto mb-2 opacity-50" />
                <p>No open orders</p>
              </div>
            ) : (
              orders.filter(order => order.status === 'open').map((order) => (
                <div key={order.id} className="p-3 bg-surface rounded border border-surface hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm">{order.symbol}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        order.side === 'buy' ? 'bg-green/20 text-green' : 'bg-red/20 text-red'
                      }`}>
                        {order.side}
                      </span>
                      <span className="text-xs text-text-secondary">{order.type}</span>
                    </div>
                    <button className="text-text-secondary hover:text-red transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-text-secondary">Quantity:</span>
                      <span className="font-mono ml-1">{order.quantity}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Price:</span>
                      <span className="font-mono ml-1">${order.price.toFixed(2)}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-text-secondary">Status:</span>
                      <span className="ml-1 text-yellow-500">{order.status}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default PositionList