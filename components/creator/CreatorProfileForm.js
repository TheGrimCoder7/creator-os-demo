import { Camera, ImageUp, PlayCircle, Upload, WandSparkles } from "lucide-react";

import { creatorFormOptions, instagramInputOptions } from "@/data/mockData";
import StepFlow from "@/components/ui/StepFlow";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

const sourceIconMap = {
  upload: Upload,
  manual: Camera,
  demo: PlayCircle
};

const onboardingSteps = [
  { id: 1, label: "Add details" },
  { id: 2, label: "Analyze" },
  { id: 3, label: "Audience data" }
];

export default function CreatorProfileForm({
  values,
  onChange,
  onSubmit,
  onChooseSource,
  onUseDemo,
  onUploadChange,
  isLoading,
  isSubmitDisabled,
  currentStep,
  contextNote
}) {
  return (
    <form className="surface-panel p-6 sm:p-7" onSubmit={onSubmit}>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Creator onboarding</p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
          Tell AI about your page
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate">
          Upload insights or enter your numbers.
        </p>
      </div>

      <StepFlow steps={onboardingSteps} currentStep={currentStep} />

      {contextNote ? (
        <div className="mt-6 rounded-3xl bg-teal-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Saved</p>
          <p className="mt-2 text-sm font-semibold text-ink">{contextNote}</p>
        </div>
      ) : null}

      <div className="mt-6 grid gap-3">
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
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {values.analyticsSource === "upload" ? (
        <div className="mt-5 rounded-3xl border border-dashed border-teal-200 bg-mist/60 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal-700">
              <ImageUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Instagram Insights screenshot</p>
              <p className="text-sm text-slate">Upload one screenshot. AI will read the audience pattern.</p>
            </div>
          </div>

          <label className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:bg-teal-50">
            <Upload className="h-4 w-4" />
            {values.uploadName ? "Change screenshot" : "Choose screenshot"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onUploadChange}
            />
          </label>

          {values.uploadName ? (
            <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-ink">
              {values.uploadName}
            </div>
          ) : null}
        </div>
      ) : null}

      {values.analyticsSource === "manual" ? (
        <div className="mt-6 grid gap-5">
          <label className="block text-sm font-semibold text-ink">
            Niche
            <select name="niche" value={values.niche} onChange={onChange} className={inputClassName}>
              <option value="">Choose niche</option>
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
              Location
              <select name="city" value={values.city} onChange={onChange} className={inputClassName}>
                <option value="">Choose location</option>
                {creatorFormOptions.cities.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block text-sm font-semibold text-ink">
            Engagement %
            <input
              name="engagement"
              type="number"
              min="0"
              step="0.1"
              value={values.engagement}
              onChange={onChange}
              className={inputClassName}
              placeholder="6.8"
            />
          </label>
        </div>
      ) : null}

      {values.analyticsSource === "demo" ? (
        <div className="mt-5 rounded-3xl bg-teal-50 p-5">
          <p className="text-sm font-semibold text-ink">Demo profile ready</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl bg-white px-4 py-3 text-sm text-ink">Fitness creator</div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm text-ink">86K followers</div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm text-ink">Indore</div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm text-ink">7.4% engagement</div>
          </div>
        </div>
      ) : null}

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
          disabled={isLoading || isSubmitDisabled}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <WandSparkles className="h-4 w-4" />
          {isLoading ? "Analyzing your audience..." : "Continue"}
        </button>
      </div>
    </form>
  );
}
