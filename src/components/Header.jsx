import React, { useState } from 'react'
import { Wallet, Settings, Bell, User } from 'lucide-react'

const Header = () => {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const connectWallet = () => {
    // Simulate wallet connection
    setIsConnected(true)
    setWalletAddress('8vQx...mK9r')
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setWalletAddress('')
  }

  return (
    <header className="trading-card border-b border-surface px-6 py-4">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SP</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">SolPerp Trader</h1>
              <p className="text-xs text-text-secondary">Trade Solana perpetuals and spot</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-text-primary hover:text-primary transition-colors">Trade</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Portfolio</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Analytics</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Markets</a>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 text-sm">
            <span className="text-text-secondary">24h Volume:</span>
            <span className="text-green font-semibold">$2.4M</span>
          </div>

          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Bell size={18} />
          </button>

          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Settings size={18} />
          </button>

          {isConnected ? (
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium">{walletAddress}</p>
                <p className="text-xs text-text-secondary">Connected</p>
              </div>
              <button 
                onClick={disconnectWallet}
                className="btn-primary flex items-center space-x-2"
              >
                <User size={16} />
                <span className="hidden sm:inline">Disconnect</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={connectWallet}
              className="btn-primary flex items-center space-x-2"
            >
              <Wallet size={16} />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header