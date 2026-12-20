import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { GARMENTS, OPTION_GROUPS } from '../data/mockData';
import { useApp } from '../store/AppContext';
import { formatDate, formatPrice } from '../utils/format';
import type { DesignDraft, OptionKey } from '../types';

export default function Customizer() {
  const { id } = useParams();
  const garment = GARMENTS.find((g) => g.id === id);
  const navigate = useNavigate();
  const { currency, drafts, saveDraft, setActiveDesign } = useApp();

  const [selections, setSelections] = useState<Record<OptionKey, string>>(() => {
    const init = {} as Record<OptionKey, string>;
    OPTION_GROUPS.forEach((group) => {
      init[group.key] = group.options[0].id;
    });
    return init;
  });
  const [monogram, setMonogram] = useState('');
  const [notes, setNotes] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const unitPrice = useMemo(() => {
    if (!garment) return 0;
    return (
      garment.basePrice +
      OPTION_GROUPS.reduce((sum, group) => {
        const opt = group.options.find((o) => o.id === selections[group.key]);
        return sum + (opt?.priceDelta ?? 0);
      }, 0)
    );
  }, [garment, selections]);

  if (!garment) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <p className="text-sm text-ink/60">Garment not found.</p>
        <Link to="/" className="btn-outline mt-4">
          Back to collection
        </Link>
      </div>
    );
  }

  const buildDraft = (): DesignDraft => ({
    garmentId: garment.id,
    selections,
    monogram: monogram.trim().toUpperCase(),
    notes: notes.trim(),
    referencePhotoName: photoName,
    savedAt: Date.now(),
  });

  const handleSave = () => {
    const draft = buildDraft();
    saveDraft(draft);
    setSavedAt(draft.savedAt);
  };

  const handleContinue = () => {
    const draft = buildDraft();
    saveDraft(draft);
    setActiveDesign(draft);
    navigate('/measurements');
  };

  const loadDraft = (d: DesignDraft) => {
    setSelections(d.selections);
    setMonogram(d.monogram);
    setNotes(d.notes);
    setPhotoName(d.referencePhotoName);
    setPhotoPreview('');
    setSavedAt(d.savedAt);
  };

  const garmentDrafts = drafts.filter((d) => d.garmentId === garment.id);

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/" className="text-xs font-medium text-ink/50 hover:text-ink">
        ← Back to collection
      </Link>
      <div className="mb-6 mt-2 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Garment customizer</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold">{garment.name}</h1>
        </div>
        <p className="text-sm text-ink/50">Base {formatPrice(garment.basePrice, currency)}</p>
      </div>

      <div className="space-y-4">
        {OPTION_GROUPS.map((group) => (
          <section key={group.key} className="card p-5">
            <h2 className="font-serif text-lg font-semibold">{group.label}</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {group.options.map((opt) => {
                const selected = selections[group.key] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelections((s) => ({ ...s, [group.key]: opt.id }))}
                    className={`w-28 rounded-xl border p-3 text-left transition ${
                      selected ? 'border-bronze bg-bronze/5' : 'border-line bg-white hover:border-ink/30'
                    }`}
                  >
                    {opt.swatch ? (
                      <span
                        className="mb-2 block h-8 w-8 rounded-full border border-ink/10"
                        style={{ backgroundColor: opt.swatch }}
                      />
                    ) : (
                      <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-[10px] font-semibold uppercase text-ink/50">
                        {opt.name.slice(0, 2)}
                      </span>
                    )}
                    <span className="block text-xs font-medium leading-tight">{opt.name}</span>
                    <span className="mt-1 block text-[11px] text-ink/50">
                      {opt.priceDelta === 0 ? 'Included' : `+${formatPrice(opt.priceDelta, currency)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <section className="card p-5">
          <h2 className="font-serif text-lg font-semibold">Finishing touches</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="monogram">
                Monogram (max 3 letters)
              </label>
              <input
                id="monogram"
                className="input uppercase"
                maxLength={3}
                value={monogram}
                onChange={(e) => setMonogram(e.target.value)}
                placeholder="e.g. AO"
              />
            </div>
            <div>
              <label className="label">Reference photo (mock upload)</label>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setPhotoName(file.name);
                    setPhotoPreview(URL.createObjectURL(file));
                  }
                }}
              />
              <button onClick={() => fileRef.current?.click()} className="btn-outline w-full !py-2.5">
                {photoName ? 'Replace photo' : 'Upload photo'}
              </button>
              {photoPreview && (
                <img src={photoPreview} alt="Reference" className="mt-2 h-20 w-20 rounded-lg object-cover" />
              )}
              {photoName && !photoPreview && <p className="mt-1 text-xs text-ink/50">{photoName}</p>}
            </div>
          </div>
          <div className="mt-4">
            <label className="label" htmlFor="notes">
              Notes for the tailor
            </label>
            <textarea
              id="notes"
              className="input"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred cufflinks, pocket square styling, occasion…"
            />
          </div>
        </section>
      </div>

      <div className="card mt-6 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-ink/50">Design total</p>
          <p className="font-serif text-2xl font-semibold">{formatPrice(unitPrice, currency)}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSave} className="btn-outline">
            {savedAt ? 'Saved ✓' : 'Save Design'}
          </button>
          <button onClick={handleContinue} className="btn-primary">
            Continue to Measurements
          </button>
        </div>
      </div>

      {garmentDrafts.length > 0 && (
        <section className="mt-6">
          <h2 className="font-serif text-lg font-semibold">Saved designs</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {garmentDrafts.map((d) => (
              <button
                key={d.savedAt}
                onClick={() => loadDraft(d)}
                className="card p-4 text-left transition hover:border-bronze"
              >
                <p className="text-sm font-medium">Design saved {formatDate(d.savedAt)}</p>
                <p className="mt-1 truncate text-xs text-ink/50">
                  {d.monogram || 'No monogram'}
                  {d.notes ? ` · ${d.notes}` : ''}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
