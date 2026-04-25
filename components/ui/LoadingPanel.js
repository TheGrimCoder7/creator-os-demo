export default function LoadingPanel({ title, steps }) {
  return (
    <div className="surface-panel flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
          AI is analyzing...
        </span>
        <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{title}</h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate">
          Simulating Creator OS intelligence across audience signals, content momentum, and monetization fit.
        </p>
      </div>

      <div className="mt-8 grid gap-4">
        {steps.map((step) => (
          <div key={step} className="rounded-3xl border border-teal-100 bg-mist p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{step}</p>
              <span className="h-2.5 w-2.5 rounded-full bg-teal-500 animate-pulse" />
            </div>
            <div className="h-2 rounded-full bg-white">
              <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-teal-500 to-teal-300 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

