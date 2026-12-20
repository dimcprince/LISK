import { ORDER_STAGES } from '../data/mockData';

export default function StageTracker({ stage }: { stage: number }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-5 sm:gap-2">
      {ORDER_STAGES.map((s, i) => {
        const done = i < stage;
        const current = i === stage;
        return (
          <li key={s.name} className="flex items-start gap-3">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                done
                  ? 'bg-ink text-ivory'
                  : current
                    ? 'bg-bronze text-white'
                    : 'border border-line bg-white text-ink/40'
              }`}
            >
              {done ? '✓' : i + 1}
            </span>
            <div>
              <p
                className={`text-sm font-medium ${
                  current ? 'text-bronze-dark' : done ? 'text-ink' : 'text-ink/40'
                }`}
              >
                {s.name}
              </p>
              {current && <p className="mt-0.5 text-xs text-ink/50">{s.blurb}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
