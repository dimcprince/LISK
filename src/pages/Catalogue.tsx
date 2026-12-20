import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GARMENTS } from '../data/mockData';
import { useApp } from '../store/AppContext';
import { formatPrice } from '../utils/format';

const CATEGORIES = ['All', 'Suits', 'Tuxedo', 'Traditional'] as const;

export default function Catalogue() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const { currency } = useApp();
  const navigate = useNavigate();

  const garments = useMemo(
    () =>
      GARMENTS.filter(
        (g) =>
          (category === 'All' || g.category === category) &&
          g.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Made to measure</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold md:text-4xl">The Collection</h1>
      </div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search garments…"
          className="input sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                category === c
                  ? 'bg-ink text-ivory'
                  : 'border border-line bg-white text-ink/60 hover:border-ink/30'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {garments.map((g) => {
          const initials = g.name
            .split(' ')
            .slice(1)
            .map((w) => w[0])
            .join('');
          return (
            <article key={g.id} className="card overflow-hidden">
              <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-stone-200 via-ivory to-stone-300">
                <span className="font-serif text-6xl tracking-widest text-ink/20">{initials}</span>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">{g.category}</p>
                <h2 className="mt-1 font-serif text-xl font-semibold">{g.name}</h2>
                <p className="mt-1 text-xs text-ink/50">{g.pieces.join(' · ')}</p>
                <p className="mt-2 text-sm text-ink/60">{g.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-serif text-lg font-semibold">{formatPrice(g.basePrice, currency)}</p>
                  <button onClick={() => navigate(`/customize/${g.id}`)} className="btn-primary !px-5 !py-2">
                    Customise
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {garments.length === 0 && (
        <p className="py-16 text-center text-sm text-ink/50">No garments match your search.</p>
      )}
    </div>
  );
}
