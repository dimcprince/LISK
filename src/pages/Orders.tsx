import { Link } from 'react-router-dom';
import StageTracker from '../components/StageTracker';
import { ORDER_STAGES } from '../data/mockData';
import { useApp } from '../store/AppContext';
import { formatDate, formatPrice } from '../utils/format';

export default function Orders() {
  const { orders, advanceStage, setFitStatus } = useApp();

  if (orders.length === 0) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <h1 className="font-serif text-2xl font-semibold">No orders yet</h1>
        <p className="mt-2 text-sm text-ink/50">Complete a mock checkout and your order will appear here.</p>
        <Link to="/" className="btn-primary mt-4">
          Browse the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">Order progress</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold">Your Orders</h1>

      <div className="mt-6 space-y-6">
        {orders.map((order) => (
          <article key={order.id} className="card p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold">{order.garmentName}</h2>
                <p className="mt-0.5 text-xs text-ink/50">
                  {order.receiptNo} · {formatDate(order.createdAt)}
                </p>
              </div>
              <span className="rounded-full bg-bronze/10 px-3 py-1 text-xs font-medium text-bronze-dark">
                {ORDER_STAGES[order.stage].name}
              </span>
            </div>

            <div className="mt-5 border-t border-line pt-5">
              <StageTracker stage={order.stage} />
            </div>

            {order.measurements.flaggedForReview && (
              <p className="mt-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium text-amber-800">
                Flagged for tailor review
              </p>
            )}

            <div className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-ink/40">Total</p>
                <p className="mt-1 font-medium">{formatPrice(order.totals.subtotal, order.currency)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-ink/40">
                  Paid {order.paymentPlan === 'full' ? 'in full' : '(50% deposit)'}
                </p>
                <p className="mt-1 font-medium">{formatPrice(order.totals.amountPaid, order.currency)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-ink/40">Balance</p>
                <p className="mt-1 font-medium">{formatPrice(order.totals.balance, order.currency)}</p>
              </div>
            </div>

            {order.stage === 3 && (
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <p className="w-full text-xs text-ink/50">Fitting stage — how does the fit look?</p>
                <button
                  onClick={() => setFitStatus(order.id, 'confirmed')}
                  className="btn-primary !px-5 !py-2"
                >
                  Confirm Fit
                </button>
                <button
                  onClick={() => setFitStatus(order.id, 'adjustment_requested')}
                  className="btn-outline !px-5 !py-2"
                >
                  Request Adjustment
                </button>
                {order.fitStatus === 'confirmed' && (
                  <span className="text-xs font-medium text-green-700">Fit confirmed ✓</span>
                )}
                {order.fitStatus === 'adjustment_requested' && (
                  <span className="text-xs font-medium text-amber-700">
                    Adjustment requested — tailor notified (mock)
                  </span>
                )}
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
              <p className="text-xs text-ink/40">Demo control</p>
              <button
                disabled={order.stage === 4}
                onClick={() => advanceStage(order.id)}
                className="btn-outline !px-5 !py-2"
              >
                {order.stage === 4 ? 'Delivered ✓' : 'Demo: Advance Stage'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
