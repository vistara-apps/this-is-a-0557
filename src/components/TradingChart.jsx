import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

const TradingChart = ({ data, selectedMarket, currentPrice }) => {
  return (
    <div className="trading-card p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold">{selectedMarket}</h2>
          <div className="flex items-center space-x-4 mt-1">
            <span className="text-2xl font-mono font-bold text-green">
              ${currentPrice.toFixed(2)}
            </span>
            <span className="text-green text-sm">+2.45%</span>
            <span className="text-text-secondary text-sm">24h</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-xs bg-primary text-white rounded">1m</button>
          <button className="px-3 py-1 text-xs text-text-secondary hover:text-text-primary">5m</button>
          <button className="px-3 py-1 text-xs text-text-secondary hover:text-text-primary">15m</button>
          <button className="px-3 py-1 text-xs text-text-secondary hover:text-text-primary">1h</button>
          <button className="px-3 py-1 text-xs text-text-secondary hover:text-text-primary">4h</button>
          <button className="px-3 py-1 text-xs text-text-secondary hover:text-text-primary">1d</button>
        </div>
      </div>

      <div className="h-[calc(100%-120px)]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#a1a1aa' }}
            />
            <YAxis 
              domain={['dataMin - 1', 'dataMax + 1']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#a1a1aa' }}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 20%, 12%)',
                border: '1px solid hsl(220, 20%, 25%)',
                borderRadius: '4px',
                color: 'hsl(0, 0%, 95%)'
              }}
              formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(130, 60%, 50%)" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: 'hsl(130, 60%, 50%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-surface">
        <div>
          <div className="text-xs text-text-secondary">24h High</div>
          <div className="font-mono text-sm">${(currentPrice * 1.05).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-text-secondary">24h Low</div>
          <div className="font-mono text-sm">${(currentPrice * 0.95).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-text-secondary">24h Volume</div>
          <div className="font-mono text-sm">1.2M</div>
        </div>
        <div>
          <div className="text-xs text-text-secondary">Market Cap</div>
          <div className="font-mono text-sm">$2.4B</div>
        </div>
      </div>
    </div>
  )
}

export default TradingChart