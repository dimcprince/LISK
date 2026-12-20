import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GARMENTS, MEASUREMENT_FIELDS, OPTION_GROUPS, ORDER_STAGES } from '../data/mockData';
import { useApp } from '../store/AppContext';
import { formatPrice } from '../utils/format';
import type { Order, PaymentPlan } from '../types';

export default function Checkout() {
  const {
    currency,
    activeDesign,
    activeMeasurements,
    setActiveDesign,
    setActiveMeasurements,
    addOrder,
  } = useApp();
  const navigate = useNavigate();
  const [plan, setPlan] = useState<PaymentPlan>('full');
  const [receipt, setReceipt] = useState<Order | null>(null);

  const garment = activeDesign ? GARMENTS.find((g) => g.id === activeDesign.garmentId) : undefined;

  if (receipt) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="card p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-bronze/10 text-xl text-bronze">
            ✓
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold">Mock payment complete</h1>
          <p className="mt-1 text-sm text-ink/50">No payment was processed — this is a demo receipt.</p>
          <dl className="mt-6 space-y-3 text-left text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Receipt</dt>
              <dd className="font-mono">{receipt.receiptNo}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Garment</dt>
              <dd className="text-right">{receipt.garmentName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Payment plan</dt>
              <dd>{receipt.paymentPlan === 'full' ? 'Paid in full' : '50% deposit'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Amount paid</dt>
              <dd className="font-medium">{formatPrice(receipt.totals.amountPaid, receipt.currency)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Balance</dt>
              <dd>{formatPrice(receipt.totals.balance, receipt.currency)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/50">Current stage</dt>
              <dd>{ORDER_STAGES[receipt.stage].name}</dd>
            </div>
          </dl>
          <button onClick={() => navigate('/orders')} className="btn-primary mt-6 w-full">
            Track my order
          </button>
        </div>
      </div>
    );
  }

  if (!activeDesign || !activeMeasurements || !garment) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <p className="text-sm text-ink/60">Your checkout is empty. Customise a garment to get started.</p>
        <Link to="/" className="btn-primary mt-4">
          Browse the collection
        </Link>
      </div>
    );
  }

  const unitPrice =
    garment.basePrice +
    OPTION_GROUPS.reduce((sum, group) => {
      const opt = group.options.find((o) => o.id === activeDesign.selections[group.key]);
      return sum + (opt?.priceDelta ?? 0);
    }, 0);
  const subtotal = unitPrice * activeMeasurements.quantity;
  const amountPaid = plan === 'full' ? subtotal : subtotal / 2;
  const balance = subtotal - amountPaid;

  const selectionLines = OPTION_GROUPS.map((group) => ({
    label: group.label,
    value: group.options.find((o) => o.id === activeDesign.selections[group.key])?.name ?? '—',
  }));

  const completePayment = () => {
    const order: Order = {
      id: `ord_${Date.now()}`,
      receiptNo: `LSK-${Date.now().toString(36).toUpperCase()}`,
      createdAt: Date.now(),
      garmentId: garment.id,
      garmentName: garment.name,
      design: activeDesign,
      measurements: activeMeasurements,
      currency,
      paymentPlan: plan,
      totals: { unitPrice, subtotal, amountPaid, balance },
      stage: 0,
      fitStatus: 'none',
    };
    addOrder(order);
    setReceipt(order);
    setActiveDesign(null);
    setActiveMeasurements(null);
  };

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Cart & checkout</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold">Order Summary</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <section className="card p-5">
            <h2 className="font-serif text-lg font-semibold">{garment.name}</h2>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
              {selectionLines.map((line) => (
                <div key={line.label}>
                  <dt className="text-[11px] uppercase tracking-wider text-ink/40">{line.label}</dt>
                  <dd className="mt-0.5">{line.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-ink/40">Monogram</dt>
                <dd className="mt-0.5">{activeDesign.monogram || '—'}</dd>
              </div>
            </dl>
            {activeDesign.notes && (
              <p className="mt-3 border-t border-line pt-3 text-xs text-ink/50">Notes: {activeDesign.notes}</p>
            )}
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold">Measurements</h2>
              {activeMeasurements.flaggedForReview && (
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                  Flagged for tailor review
                </span>
              )}
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
              {MEASUREMENT_FIELDS.map((f) => (
                <div key={f.key}>
                  <dt className="text-[11px] uppercase tracking-wider text-ink/40">{f.label}</dt>
                  <dd className="mt-0.5">
                    {activeMeasurements.values[f.key]} {activeMeasurements.unit}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-ink/40">Fit</dt>
                <dd className="mt-0.5">{activeMeasurements.fitPreference}</dd>
              </div>
            </dl>
          </section>

          <section className="card p-5">
            <h2 className="font-serif text-lg font-semibold">Delivery</h2>
            <p className="mt-2 text-sm text-ink/60">
              {activeMeasurements.deliveryAddress}, {activeMeasurements.deliveryCountry}
            </p>
            <p className="mt-1 text-xs text-ink/50">
              Occasion: {activeMeasurements.occasionDate} · Quantity: {activeMeasurements.quantity}
            </p>
          </section>
        </div>

        <div className="lg:col-span-2">
          <section className="card p-5">
            <h2 className="font-serif text-lg font-semibold">Payment</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {(
                [
                  { id: 'full', label: 'Pay in Full' },
                  { id: 'deposit', label: 'Pay Deposit (50%)' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    plan === p.id ? 'border-bronze bg-bronze/5' : 'border-line hover:border-ink/30'
                  }`}
                >
                  <p className="text-sm font-semibold">{p.label}</p>
                  <p className="mt-1 text-xs text-ink/50">
                    {formatPrice(p.id === 'full' ? subtotal : subtotal / 2, currency)}
                  </p>
                </button>
              ))}
            </div>

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/50">
                  {formatPrice(unitPrice, currency)} × {activeMeasurements.quantity}
                </dt>
                <dd>{formatPrice(subtotal, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/50">Due today</dt>
                <dd className="font-medium">{formatPrice(amountPaid, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/50">Balance</dt>
                <dd>{formatPrice(balance, currency)}</dd>
              </div>
            </dl>

            <button onClick={completePayment} className="btn-primary mt-5 w-full">
              Complete Mock Payment
            </button>
            <p className="mt-2 text-center text-[11px] text-ink/40">Demo only — no real payment is processed.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
