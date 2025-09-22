import React, { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts'
import { useTradingContext } from '../contexts/TradingContext'
import { BarChart3, TrendingUp, Clock, Maximize2 } from 'lucide-react'

const TradingChart = () => {
  const { selectedMarket, chartData } = useTradingContext()
  const [timeframe, setTimeframe] = useState('1H')
  
  const timeframes = ['1M', '5M', '15M', '1H', '4H', '1D', '1W']
  
  // Convert OHLC data to line chart data
  const lineData = chartData.map(candle => ({
    time: candle.time,
    price: candle.close
  }))
  
  const currentPrice = selectedMarket?.lastPrice || 0
  const priceChange = chartData.length > 1 ? 
    ((chartData[chartData.length - 1].close - chartData[0].close) / chartData[0].close * 100) : 0

  return (
    <div className="h-full bg-surface flex flex-col">
      {/* Chart Header */}
      <div className="p-4 border-b border-bg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-text-primary">{selectedMarket?.symbol}</h2>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-mono text-text-primary">
                ${currentPrice.toLocaleString()}
              </span>
              <span className={`text-sm flex items-center space-x-1 ${
                priceChange >= 0 ? 'text-green' : 'text-red'
              }`}>
                <TrendingUp className={`w-4 h-4 ${priceChange < 0 ? 'rotate-180' : ''}`} />
                <span>{priceChange > 0 ? '+' : ''}{priceChange.toFixed(2)}%</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-bg rounded transition-colors">
              <BarChart3 className="w-4 h-4 text-text-secondary" />
            </button>
            <button className="p-2 hover:bg-bg rounded transition-colors">
              <Clock className="w-4 h-4 text-text-secondary" />
            </button>
            <button className="p-2 hover:bg-bg rounded transition-colors">
              <Maximize2 className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="p-4 border-b border-bg">
        <div className="flex space-x-1 overflow-x-auto">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs rounded whitespace-nowrap transition-colors ${
                timeframe === tf
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#a3a3a3' }}
              tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            />
            <YAxis 
              domain={['dataMin - 50', 'dataMax + 50']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#a3a3a3' }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <ReferenceLine 
              y={currentPrice} 
              stroke="#ef4444" 
              strokeDasharray="3 3" 
              strokeWidth={1}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TradingChart