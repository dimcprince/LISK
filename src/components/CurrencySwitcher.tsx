import { CURRENCIES } from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { CurrencyCode } from '../types';

export default function CurrencySwitcher() {
  const { currency, setCurrency } = useApp();
  return (
    <select
      aria-label="Currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
      className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold outline-none focus:border-bronze"
    >
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.code} — {c.label}
        </option>
      ))}
    </select>
  );
}
