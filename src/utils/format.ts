import { CURRENCIES } from '../data/mockData';
import type { CurrencyCode } from '../types';

export function formatPrice(ngn: number, currency: CurrencyCode): string {
  const c = CURRENCIES.find((x) => x.code === currency) ?? CURRENCIES[0];
  const value = ngn / c.ngnPerUnit;
  const decimals = currency === 'NGN' ? 0 : 2;
  return `${c.symbol}${value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
