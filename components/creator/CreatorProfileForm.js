import { Camera, ImageUp, PlayCircle, Upload, WandSparkles } from "lucide-react";

import { creatorFormOptions, instagramInputOptions } from "@/data/mockData";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

const sourceIconMap = {
  upload: Upload,
  sample: Camera,
  demo: PlayCircle
};

export default function CreatorProfileForm({
  values,
  onChange,
  onSubmit,
  onChooseSource,
  onUseDemo,
  isLoading,
  contextNote
}) {
  return (
    <form className="surface-panel p-6 sm:p-7" onSubmit={onSubmit}>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Creator onboarding</p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
          Upload your insights
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate">
          AI reads your audience, tells you what to post next, and unlocks brand matches.
        </p>
      </div>

      {contextNote ? (
        <div className="mb-6 rounded-3xl bg-teal-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Saved memory</p>
          <p className="mt-2 text-sm leading-6 text-slate">{contextNote}</p>
        </div>
      ) : null}

      <div className="grid gap-3">
        {instagramInputOptions.map((option) => {
          const isActive = values.analyticsSource === option.id;
          const Icon = sourceIconMap[option.id];

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChooseSource(option.id)}
              className={`rounded-3xl border p-4 text-left transition ${
                isActive
                  ? "border-teal-300 bg-teal-50 shadow-soft"
                  : "border-teal-100 bg-white hover:border-teal-200 hover:bg-mist"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    isActive ? "bg-ink text-white" : "bg-mist text-teal-700"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{option.label}</p>
                  <p className="mt-1 text-sm text-slate">{option.hint}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-teal-700">{option.helper}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {values.analyticsSource === "upload" ? (
        <label className="mt-5 block text-sm font-semibold text-ink">
          Upload screenshot
          <div className="mt-2 rounded-3xl border border-dashed border-teal-200 bg-mist/60 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal-700">
                <ImageUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Instagram Insights screenshot</p>
                <p className="text-sm text-slate">Mock parsing only. No real image processing needed.</p>
              </div>
            </div>
            <input
              name="uploadName"
              type="text"
              value={values.uploadName || ""}
              onChange={onChange}
              className={inputClassName}
              placeholder="Example: insights-april.png"
            />
          </div>
        </label>
      ) : null}

      <div className="mt-6 grid gap-5">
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

        <div className="grid gap-4 sm:grid-cols-2">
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
            City
            <select name="city" value={values.city} onChange={onChange} className={inputClassName}>
              {creatorFormOptions.cities.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-ink">
            Language
            <select name="language" value={values.language} onChange={onChange} className={inputClassName}>
              {creatorFormOptions.languages.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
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
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onUseDemo}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
        >
          <PlayCircle className="h-4 w-4" />
          Use demo profile
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <WandSparkles className="h-4 w-4" />
          {isLoading ? "Analyzing your audience..." : "Continue"}
        </button>
      </div>
    </form>
  );
}
