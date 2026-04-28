import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  PlayCircle,
  Sparkles,
  Target,
  Users
} from "lucide-react";

import LoadingPanel from "@/components/ui/LoadingPanel";
import SectionCard from "@/components/ui/SectionCard";
import StatTile from "@/components/ui/StatTile";
import StepFlow from "@/components/ui/StepFlow";
import { useAppState } from "@/components/system/AppStateProvider";
import { brandCampaignOptions, demoCampaignInput } from "@/data/mockData";
import {
  generateAnalytics,
  generateCampaignStrategy,
  matchCreatorsToCampaign
} from "@/utils/aiEngine";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

const onboardingSteps = [
  { id: 1, label: "Add brief" },
  { id: 2, label: "Build plan" },
  { id: 3, label: "Review results" }
];

const initialState = {
  goal: "",
  budget: "",
  category: "",
  targetAudience: ""
};

const buildCampaignInput = (draft) => ({
  ...draft,
  geography: "India - Tier 2",
  desiredOutcome:
    draft.goal === "Awareness"
      ? "Content reach"
      : draft.goal === "UGC library"
        ? "UGC assets"
        : "Sales"
});

const isCampaignDraftValid = (draft) =>
  Boolean(draft.goal && draft.budget && draft.category && draft.targetAudience);

const pickVisibleDemoBrief = () => ({
  goal: demoCampaignInput.goal,
  budget: demoCampaignInput.budget,
  category: demoCampaignInput.category,
  targetAudience: demoCampaignInput.targetAudience
});

export default function BrandCampaignBuilder() {
  const {
    creatorSession,
    campaignDraft,
    campaignSession,
    isHydrated,
    saveCampaignDraft,
    saveCampaignSession
  } = useAppState();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (campaignDraft) {
      setForm((current) => ({
        ...current,
        ...campaignDraft
      }));
    }

    if (campaignSession) {
      setResult(campaignSession);
      return;
    }

    if (!campaignDraft && creatorSession) {
      const nextDraft = {
        ...initialState,
        category: creatorSession.profile.niche,
        targetAudience: creatorSession.insights.matchSignals.bestAudience
      };

      setForm(nextDraft);
      saveCampaignDraft(nextDraft);
    }
  }, [campaignDraft, campaignSession, creatorSession, isHydrated, saveCampaignDraft]);

  const updateDraft = (nextDraft) => {
    setForm(nextDraft);
    saveCampaignDraft(nextDraft);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    updateDraft({
      ...form,
      [name]: value
    });
  };

  const loadDemoBrief = () => {
    updateDraft(pickVisibleDemoBrief());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isCampaignDraftValid(form)) {
      return;
    }

    setLoading(true);

    const input = buildCampaignInput(form);
    const matchedCreators = await matchCreatorsToCampaign(input, {
      creatorSession
    });
    const strategy = await generateCampaignStrategy(input, {
      creatorSession,
      matchedCreators
    });
    const analytics = await generateAnalytics(
      {
        input,
        matchedCreators,
        strategy
      },
      { creatorSession }
    );

    const nextResult = {
      input,
      matchedCreators,
      strategy,
      analytics,
      generatedAt: new Date().toISOString()
    };

    setResult(nextResult);
    saveCampaignSession(nextResult, analytics);
    setLoading(false);
  };

  const currentStep = loading ? 2 : result ? 3 : 1;
  const contextNote = creatorSession
    ? `${creatorSession.profile.niche} creator memory is active.`
    : "AI will use the wider creator pool.";

  return (
    <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
      <div className="grid gap-6">
        <form className="surface-panel p-6 sm:p-7" onSubmit={handleSubmit}>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Brand onboarding</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
              Tell AI about the campaign
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate">
              Four inputs. Clear plan.
            </p>
          </div>

          <StepFlow steps={onboardingSteps} currentStep={currentStep} />

          <div className="mt-6 rounded-3xl bg-teal-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Connected</p>
            <p className="mt-2 text-sm font-semibold text-ink">{contextNote}</p>
          </div>

          <div className="mt-6 grid gap-5">
            <label className="block text-sm font-semibold text-ink">
              Campaign goal
              <select name="goal" value={form.goal} onChange={handleChange} className={inputClassName}>
                <option value="">Choose goal</option>
                {brandCampaignOptions.goals.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold text-ink">
              Budget
              <input
                type="number"
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClassName}
                placeholder="22000"
              />
            </label>

            <label className="block text-sm font-semibold text-ink">
              Category
              <select name="category" value={form.category} onChange={handleChange} className={inputClassName}>
                <option value="">Choose category</option>
                {brandCampaignOptions.categories.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold text-ink">
              Audience
              <select
                name="targetAudience"
                value={form.targetAudience}
                onChange={handleChange}
                className={inputClassName}
              >
                <option value="">Choose audience</option>
                {brandCampaignOptions.audiences.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6 rounded-[28px] bg-ink p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Step 1 preview</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
                Goal: {form.goal || "Not set"}
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
                Budget: {form.budget ? `Rs ${form.budget}` : "Not set"}
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
                Category: {form.category || "Not set"}
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
                Audience: {form.targetAudience || "Not set"}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={loadDemoBrief}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
            >
              <PlayCircle className="h-4 w-4" />
              Use demo brief
            </button>

            <button
              type="submit"
              disabled={loading || !isCampaignDraftValid(form)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Sparkles className="h-4 w-4" />
              {loading ? "Building campaign..." : "Continue"}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <LoadingPanel
          title="Building campaign..."
          steps={[
            "Reading the campaign goal",
            "Ranking ideal creators",
            "Forecasting expected results"
          ]}
        />
      ) : result ? (
        <div className="grid gap-6">
          <div className="grid gap-4 md:grid-cols-3">
            <StatTile
              label="Expected views"
              value={result.strategy.forecast.projectedViews}
              hint="Reach"
            />
            <StatTile
              label="Expected CTR"
              value={result.strategy.forecast.projectedCtr}
              hint="Clicks"
            />
            <StatTile
              label="Expected conversions"
              value={result.strategy.forecast.projectedConversions}
              hint="Results"
            />
          </div>

          <SectionCard
            title="Campaign strategy"
            eyebrow="Step 3"
            action={
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Open workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          >
            <div className="rounded-[28px] bg-ink p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">AI strategy</p>
              <p className="mt-3 font-display text-2xl font-semibold">{result.strategy.headline}</p>
              <p className="mt-3 text-sm text-white/80">{result.strategy.strategy}</p>
            </div>
          </SectionCard>

          <SectionCard title="Ideal creators" eyebrow="Best matches">
            <div className="grid gap-4 md:grid-cols-2">
              {result.matchedCreators.slice(0, 4).map((creator) => (
                <article key={creator.id} className="rounded-3xl border border-teal-100 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{creator.name}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                        {creator.niche} - {creator.city}
                      </p>
                    </div>
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                      {creator.matchPercent}% match
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2 text-sm text-slate">
                    <p>
                      <Users className="mr-2 inline h-4 w-4 text-teal-700" />
                      {creator.audience}
                    </p>
                    <p>
                      <Target className="mr-2 inline h-4 w-4 text-teal-700" />
                      {creator.engagementRate}% engagement
                    </p>
                    <p>
                      <BadgeIndianRupee className="mr-2 inline h-4 w-4 text-teal-700" />
                      {creator.estimatedCost}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Expected results" eyebrow="What AI predicts">
            <div className="grid gap-3 md:grid-cols-3">
              {result.strategy.expectedOutcomes.map((item) => (
                <div key={item} className="rounded-3xl border border-teal-100 bg-white p-5 text-sm font-semibold text-ink">
                  {item}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      ) : (
        <SectionCard title="Brand flow" eyebrow="Simple onboarding">
          <div className="grid gap-3">
            <div className="rounded-3xl border border-teal-100 bg-mist/70 p-4 text-sm text-ink">
              Step 1: enter campaign goal, budget, category, audience
            </div>
            <div className="rounded-3xl border border-teal-100 bg-mist/70 p-4 text-sm text-ink">
              Step 2: AI builds the plan
            </div>
            <div className="rounded-3xl border border-teal-100 bg-mist/70 p-4 text-sm text-ink">
              Step 3: review strategy, creators, expected results
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
