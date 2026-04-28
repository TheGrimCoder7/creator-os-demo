export default function StatTile({ label, value, hint }) {
  return (
    <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-5">
      <p className="text-sm font-medium text-slate">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">{value}</p>
      {hint ? <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-slate">{hint}</p> : null}
    </div>
  );
}
