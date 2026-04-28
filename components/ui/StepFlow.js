export default function StepFlow({ steps, currentStep }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {steps.map((step) => {
        const isActive = currentStep === step.id;
        const isDone = currentStep > step.id;

        return (
          <div
            key={step.id}
            className={`rounded-3xl border px-4 py-3 transition ${
              isActive
                ? "border-teal-300 bg-teal-50 shadow-soft"
                : isDone
                  ? "border-teal-100 bg-white"
                  : "border-teal-100 bg-mist/70"
            }`}
          >
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isActive ? "text-teal-700" : "text-slate"}`}>
              Step {step.id}
            </p>
            <p className="mt-2 text-sm font-semibold text-ink">{step.label}</p>
          </div>
        );
      })}
    </div>
  );
}
