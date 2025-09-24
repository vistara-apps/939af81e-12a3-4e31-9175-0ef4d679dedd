'use client';

import { ReactNode } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Settings2, Trophy, User } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-border sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-fg">QuestChain</h1>
                <p className="text-sm text-muted">Task Marketplace</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Theme Selector */}
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as any)}
                className="bg-surface border border-border rounded-md px-2 py-1 text-sm text-fg"
              >
                <option value="default">Default</option>
                <option value="celo">Celo</option>
                <option value="solana">Solana</option>
                <option value="base">Base</option>
                <option value="coinbase">Coinbase</option>
              </select>

              {/* Wallet Connection */}
              <Wallet>
                <ConnectWallet>
                  <div className="flex items-center space-x-2 bg-surface border border-border rounded-lg px-3 py-2">
                    <Avatar className="w-6 h-6" />
                    <Name className="text-sm font-medium" />
                  </div>
                </ConnectWallet>
              </Wallet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card border-t border-border">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center space-y-1 text-accent">
              <Trophy className="w-5 h-5" />
              <span className="text-xs font-medium">Tasks</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-fg transition-colors">
              <User className="w-5 h-5" />
              <span className="text-xs font-medium">Profile</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-fg transition-colors">
              <Settings2 className="w-5 h-5" />
              <span className="text-xs font-medium">Settings</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom padding to account for fixed navigation */}
      <div className="h-20"></div>
    </div>
  );
}
