import React, { useState } from 'react'
import Header from './components/Header'
import TradingChart from './components/TradingChart'
import OrderBook from './components/OrderBook'
import OrderEntry from './components/OrderEntry'
import PositionList from './components/PositionList'
import MarketList from './components/MarketList'
import { TradingProvider } from './contexts/TradingContext'

function App() {
  return (
    <TradingProvider>
      <div className="min-h-screen bg-bg text-text-primary">
        <Header />
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          {/* Left Sidebar - Markets */}
          <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-surface">
            <MarketList />
          </div>
          
          {/* Main Trading Area */}
          <div className="flex-1 flex flex-col">
            {/* Top Section - Chart and Order Book */}
            <div className="flex flex-col xl:flex-row flex-1">
              {/* Chart */}
              <div className="flex-1 border-b xl:border-b-0 xl:border-r border-surface">
                <TradingChart />
              </div>
              
              {/* Order Book */}
              <div className="w-full xl:w-80 border-b xl:border-b-0 border-surface">
                <OrderBook />
              </div>
            </div>
            
            {/* Bottom Section - Order Entry and Positions */}
            <div className="h-80 flex flex-col lg:flex-row border-t border-surface">
              {/* Order Entry */}
              <div className="w-full lg:w-96 border-b lg:border-b-0 lg:border-r border-surface">
                <OrderEntry />
              </div>
              
              {/* Positions */}
              <div className="flex-1">
                <PositionList />
              </div>
            </div>
          </div>
        </div>
      </div>
    </TradingProvider>
  )
}

export default App