import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DELIVERY_COUNTRIES, FIT_PREFERENCES, MEASUREMENT_FIELDS } from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { FitPreference, MeasurementKey, MeasurementUnit } from '../types';

const CM_PER_INCH = 2.54;

export default function Measurements() {
  const { activeDesign, setActiveMeasurements } = useApp();
  const navigate = useNavigate();
  const [unit, setUnit] = useState<MeasurementUnit>('cm');
  const [values, setValues] = useState<Record<MeasurementKey, string>>({
    chest: '',
    waist: '',
    shoulders: '',
    sleeve: '',
    neck: '',
    trouserLength: '',
    inseam: '',
  });
  const [fit, setFit] = useState<FitPreference>('Classic');
  const [occasionDate, setOccasionDate] = useState('');
  const [country, setCountry] = useState(DELIVERY_COUNTRIES[0]);
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  if (!activeDesign) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <p className="text-sm text-ink/60">Start by customising a garment first.</p>
        <Link to="/" className="btn-primary mt-4">
          Browse the collection
        </Link>
      </div>
    );
  }

  const toCm = (v: string): number | null => {
    const n = parseFloat(v);
    if (isNaN(n)) return null;
    return unit === 'in' ? n * CM_PER_INCH : n;
  };

  const isFlagged = (key: MeasurementKey, v: string): boolean => {
    const cm = toCm(v);
    if (cm === null) return false;
    const field = MEASUREMENT_FIELDS.find((f) => f.key === key);
    if (!field) return false;
    return cm < field.minCm || cm > field.maxCm;
  };

  const anyFlagged = MEASUREMENT_FIELDS.some((f) => isFlagged(f.key, values[f.key]));

  const switchUnit = (next: MeasurementUnit) => {
    if (next === unit) return;
    setValues((prev) => {
      const converted = { ...prev };
      (Object.keys(converted) as MeasurementKey[]).forEach((k) => {
        const n = parseFloat(converted[k]);
        if (!isNaN(n)) {
          converted[k] = next === 'in' ? (n / CM_PER_INCH).toFixed(1) : (n * CM_PER_INCH).toFixed(1);
        }
      });
      return converted;
    });
    setUnit(next);
  };

  const handleContinue = () => {
    const nums = MEASUREMENT_FIELDS.map((f) => parseFloat(values[f.key]));
    if (nums.some((n) => isNaN(n) || n <= 0)) {
      setError('Please enter a positive number for every measurement.');
      return;
    }
    if (!occasionDate) {
      setError('Please choose an occasion date.');
      return;
    }
    if (!address.trim()) {
      setError('Please enter a delivery address.');
      return;
    }
    const profileValues = {} as Record<MeasurementKey, number>;
    MEASUREMENT_FIELDS.forEach((f) => {
      profileValues[f.key] = parseFloat(values[f.key]);
    });
    setActiveMeasurements({
      unit,
      values: profileValues,
      fitPreference: fit,
      occasionDate,
      deliveryCountry: country,
      deliveryAddress: address.trim(),
      quantity,
      flaggedForReview: anyFlagged,
    });
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Guided measurements</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold">Measurements & Order Scope</h1>
      <p className="mt-2 text-sm text-ink/50">
        Designing: <span className="font-medium text-ink">{activeDesign.garmentId}</span>
      </p>

      <div className="mt-5">
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          {(['cm', 'in'] as MeasurementUnit[]).map((u) => (
            <button
              key={u}
              onClick={() => switchUnit(u)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                unit === u ? 'bg-ink text-ivory' : 'text-ink/50'
              }`}
            >
              {u === 'cm' ? 'Centimetres' : 'Inches'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {MEASUREMENT_FIELDS.map((f) => {
          const flagged = isFlagged(f.key, values[f.key]);
          return (
            <div key={f.key} className="card p-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium" htmlFor={f.key}>
                  {f.label}
                </label>
                <span className="text-xs text-ink/40">{unit}</span>
              </div>
              <input
                id={f.key}
                type="number"
                min="0"
                step="0.1"
                className={`input mt-2 ${flagged ? 'border-amber-500' : ''}`}
                value={values[f.key]}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                placeholder="0"
              />
              <p className="mt-1.5 text-xs text-ink/50">{f.guide}</p>
              {flagged && (
                <p className="mt-2 inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                  Outside the typical range — will be flagged for tailor review
                </p>
              )}
            </div>
          );
        })}
      </div>

      <section className="card mt-6 p-5">
        <h2 className="font-serif text-lg font-semibold">Fit preference</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {FIT_PREFERENCES.map((f) => (
            <button
              key={f.id}
              onClick={() => setFit(f.id)}
              className={`rounded-xl border p-4 text-left transition ${
                fit === f.id ? 'border-bronze bg-bronze/5' : 'border-line hover:border-ink/30'
              }`}
            >
              <p className="text-sm font-semibold">{f.id}</p>
              <p className="mt-1 text-xs text-ink/50">{f.description}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="card mt-6 p-5">
        <h2 className="font-serif text-lg font-semibold">Occasion & delivery</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="occasion">
              Occasion date
            </label>
            <input
              id="occasion"
              type="date"
              className="input"
              value={occasionDate}
              onChange={(e) => setOccasionDate(e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="quantity">
              Quantity
            </label>
            <input
              id="quantity"
              type="number"
              min={1}
              max={10}
              className="input"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="country">
              Delivery country
            </label>
            <select
              id="country"
              className="input"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              {DELIVERY_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="address">
              Delivery address
            </label>
            <textarea
              id="address"
              className="input"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, city, state"
            />
          </div>
        </div>
      </section>

      {anyFlagged && (
        <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
          Some measurements look unusual. You can proceed — your order will be flagged for tailor review.
        </p>
      )}
      {error && <p className="mt-4 text-sm font-medium text-red-700">{error}</p>}

      <button onClick={handleContinue} className="btn-primary mt-6 w-full">
        Continue to Checkout
      </button>
    </div>
  );
}
