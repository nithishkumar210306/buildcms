// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function formatDate(date: string | undefined): string {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    DRAFT: 'bg-slate-100 text-slate-700',
    PLANNING: 'bg-blue-100 text-blue-700',
    IN_PROGRESS: 'bg-amber-100 text-amber-700',
    ON_HOLD: 'bg-orange-100 text-orange-700',
    COMPLETED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
    PENDING: 'bg-slate-100 text-slate-600',
    BLOCKED: 'bg-red-100 text-red-700',
    AVAILABLE: 'bg-green-100 text-green-700',
    BUSY: 'bg-amber-100 text-amber-700',
    INACTIVE: 'bg-slate-100 text-slate-500',
    SUSPENDED: 'bg-red-100 text-red-700',
  };
  return map[status] || 'bg-slate-100 text-slate-600';
}

export function getStatusDot(status: string): string {
  const map: Record<string, string> = {
    DRAFT: 'bg-slate-400',
    PLANNING: 'bg-blue-500',
    IN_PROGRESS: 'bg-amber-500',
    ON_HOLD: 'bg-orange-500',
    COMPLETED: 'bg-green-500',
    CANCELLED: 'bg-red-500',
  };
  return map[status] || 'bg-slate-400';
}

export function getBudgetHealth(estimated: number, actual: number): 'good' | 'warning' | 'danger' {
  if (!estimated) return 'good';
  const ratio = actual / estimated;
  if (ratio < 0.8) return 'good';
  if (ratio < 0.95) return 'warning';
  return 'danger';
}

export function daysRemaining(date: string | undefined): number | null {
  if (!date) return null;
  const diff = new Date(date).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
