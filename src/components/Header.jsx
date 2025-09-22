import React from 'react'
import { Wallet, Settings, Bell } from 'lucide-react'
import { useTradingContext } from '../contexts/TradingContext'

const Header = () => {
  const { walletConnected, walletAddress, connectWallet } = useTradingContext()

  return (
    <header className="h-16 bg-surface border-b border-surface flex items-center justify-between px-4 lg:px-6">
      {/* Logo */}
      <div className="flex items-center space-x-4">
        <div className="text-xl font-bold text-accent">SolPerp</div>
        <div className="hidden sm:block text-sm text-text-secondary">Trader</div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center space-x-6">
        <a href="#" className="text-text-primary hover:text-accent transition-colors">Trade</a>
        <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">Portfolio</a>
        <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">Analytics</a>
      </nav>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        <button className="p-2 hover:bg-bg rounded-md transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
        </button>
        <button className="p-2 hover:bg-bg rounded-md transition-colors">
          <Settings className="w-5 h-5 text-text-secondary" />
        </button>
        
        {walletConnected ? (
          <div className="flex items-center space-x-2 bg-bg px-3 py-2 rounded-md">
            <div className="w-2 h-2 bg-green rounded-full"></div>
            <span className="text-sm font-mono text-text-primary">
              {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
            </span>
          </div>
        ) : (
          <button 
            onClick={connectWallet}
            className="btn-primary flex items-center space-x-2"
          >
            <Wallet className="w-4 h-4" />
            <span className="hidden sm:inline">Connect Wallet</span>
          </button>
        )}
      </div>
    </header>
  )
}

export default Header