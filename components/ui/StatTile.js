export default function StatTile({ label, value, hint }) {
  return (
    <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-5">
      <p className="text-sm font-medium text-slate">{label}</p>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate">{hint}</p>
    </div>
  );
}

