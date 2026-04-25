import { WandSparkles } from "lucide-react";

import { creatorFormOptions } from "@/data/mockData";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

export default function CreatorProfileForm({
  values,
  onChange,
  onSubmit,
  isLoading,
  contextNote
}) {
  return (
    <form className="surface-panel p-6 sm:p-7" onSubmit={onSubmit}>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Creator intake</p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
          Enter creator profile
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate">
          Generate creator intelligence once, then let the rest of Creator OS reuse it for campaign matching and workspace decisions.
        </p>
      </div>

      {contextNote ? (
        <div className="mb-6 rounded-3xl bg-teal-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">AI memory</p>
          <p className="mt-2 text-sm leading-6 text-slate">{contextNote}</p>
        </div>
      ) : null}

      <div className="grid gap-5">
        <label className="block text-sm font-semibold text-ink">
          Niche
          <select name="niche" value={values.niche} onChange={onChange} className={inputClassName}>
            {creatorFormOptions.niches.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-ink">
          Followers
          <input
            name="followers"
            type="number"
            min="1000"
            step="1000"
            value={values.followers}
            onChange={onChange}
            className={inputClassName}
            placeholder="85000"
          />
        </label>

        <label className="block text-sm font-semibold text-ink">
          Goal
          <select name="goal" value={values.goal} onChange={onChange} className={inputClassName}>
            {creatorFormOptions.goals.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <WandSparkles className="h-4 w-4" />
        {isLoading ? "AI analyzing your profile..." : "Generate creator intelligence"}
      </button>
    </form>
  );
}
