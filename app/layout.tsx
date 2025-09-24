import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QuestChain - Decentralized Task Marketplace',
  description: 'A decentralized platform where agents can discover, claim, and complete tasks with automated on-chain payouts.',
  keywords: ['blockchain', 'tasks', 'agents', 'base', 'miniapp', 'defi'],
  authors: [{ name: 'QuestChain Team' }],
  openGraph: {
    title: 'QuestChain - Decentralized Task Marketplace',
    description: 'Discover, claim, and complete tasks with automated on-chain payouts.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            <div className="min-h-screen bg-bg text-fg">
              {children}
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
