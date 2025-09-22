import React, { useState } from 'react'
import { useTradingContext } from '../contexts/TradingContext'
import { X, MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react'

const PositionList = () => {
  const { positions, orders } = useTradingContext()
  const [activeTab, setActiveTab] = useState('positions')

  const TabButton = ({ id, label, count }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-3 py-2 text-sm transition-colors ${
        activeTab === id
          ? 'text-text-primary border-b-2 border-primary'
          : 'text-text-secondary hover:text-text-primary'
      }`}
    >
      {label} {count > 0 && <span className="ml-1">({count})</span>}
    </button>
  )

  const PositionRow = ({ position }) => {
    const unrealizedPnl = Math.random() * 200 - 100 // Mock P&L calculation
    const pnlPercentage = (unrealizedPnl / position.margin) * 100

    return (
      <div className="flex items-center justify-between py-2 px-3 hover:bg-bg transition-colors">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-text-primary">{position.symbol}</span>
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-1 rounded ${
                position.side === 'buy' 
                  ? 'bg-green/20 text-green' 
                  : 'bg-red/20 text-red'
              }`}>
                {position.side === 'buy' ? 'Long' : 'Short'}
              </span>
              <span className="text-xs text-text-secondary">{position.leverage}x</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <div className="text-center">
            <div className="text-text-secondary">Size</div>
            <div className="text-text-primary font-mono">{position.size}</div>
          </div>
          <div className="text-center">
            <div className="text-text-secondary">Entry</div>
            <div className="text-text-primary font-mono">${position.entryPrice.toLocaleString()}</div>
          </div>
          <div className="text-center">
            <div className="text-text-secondary">P&L</div>
            <div className={`font-mono ${unrealizedPnl >= 0 ? 'text-green' : 'text-red'}`}>
              {unrealizedPnl >= 0 ? '+' : ''}${unrealizedPnl.toFixed(2)}
              <div className="text-xs">({pnlPercentage.toFixed(1)}%)</div>
            </div>
          </div>
          <button className="p-1 hover:bg-surface rounded">
            <X className="w-4 h-4 text-text-secondary hover:text-red" />
          </button>
        </div>
      </div>
    )
  }

  const OrderRow = ({ order }) => {
    return (
      <div className="flex items-center justify-between py-2 px-3 hover:bg-bg transition-colors">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-text-primary">{order.symbol}</span>
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-1 rounded ${
                order.side === 'buy' 
                  ? 'bg-green/20 text-green' 
                  : 'bg-red/20 text-red'
              }`}>
                {order.side}
              </span>
              <span className="text-xs text-text-secondary">{order.orderType}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <div className="text-center">
            <div className="text-text-secondary">Quantity</div>
            <div className="text-text-primary font-mono">{order.quantity}</div>
          </div>
          <div className="text-center">
            <div className="text-text-secondary">Price</div>
            <div className="text-text-primary font-mono">
              {order.price ? `$${order.price.toLocaleString()}` : 'Market'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-text-secondary">Status</div>
            <div className={`font-medium ${
              order.status === 'filled' ? 'text-green' : 
              order.status === 'pending' ? 'text-yellow-500' : 'text-text-primary'
            }`}>
              {order.status}
            </div>
          </div>
          <button className="p-1 hover:bg-surface rounded">
            <X className="w-4 h-4 text-text-secondary hover:text-red" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full bg-surface flex flex-col">
      {/* Tabs */}
      <div className="border-b border-bg">
        <div className="flex space-x-6 px-4">
          <TabButton id="positions" label="Positions" count={positions.length} />
          <TabButton id="orders" label="Orders" count={orders.length} />
          <TabButton id="history" label="History" count={0} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'positions' && (
          <div>
            {positions.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-text-secondary mb-2">No positions</div>
                <div className="text-sm text-text-secondary">
                  Place a trade to see your positions here
                </div>
              </div>
            ) : (
              positions.map((position) => (
                <PositionRow key={position.id} position={position} />
              ))
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-text-secondary mb-2">No orders</div>
                <div className="text-sm text-text-secondary">
                  Place an order to see it here
                </div>
              </div>
            ) : (
              orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-8 text-center">
            <div className="text-text-secondary mb-2">No trading history</div>
            <div className="text-sm text-text-secondary">
              Your completed trades will appear here
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PositionList