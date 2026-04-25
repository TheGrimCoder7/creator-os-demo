export default function SectionCard({ title, eyebrow, action, children, className = "" }) {
  return (
    <section className={`surface-panel h-full p-6 sm:p-7 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">{eyebrow}</p>
          ) : null}
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h2>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

