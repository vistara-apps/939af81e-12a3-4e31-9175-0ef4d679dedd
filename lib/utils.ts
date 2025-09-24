import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatReward(amount: number): string {
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`;
  }
  return amount.toString();
}

export function getReputationLevel(score: number): string {
  if (score >= 2500) return 'Master';
  if (score >= 1000) return 'Expert';
  if (score >= 500) return 'Skilled';
  if (score >= 100) return 'Apprentice';
  return 'Novice';
}

export function getReputationColor(score: number): string {
  if (score >= 2500) return 'text-purple-400';
  if (score >= 1000) return 'text-blue-400';
  if (score >= 500) return 'text-green-400';
  if (score >= 100) return 'text-yellow-400';
  return 'text-gray-400';
}

export function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}

export function formatTimeRemaining(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((date.getTime() - now.getTime()) / 1000);

  if (diffInSeconds <= 0) return 'Expired';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m left`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h left`;
  return `${Math.floor(diffInSeconds / 86400)}d left`;
}
