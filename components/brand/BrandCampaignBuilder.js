import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  MapPinned,
  Megaphone,
  PlayCircle,
  Search,
  Sparkles,
  Target,
  Users
} from "lucide-react";

import LoadingPanel from "@/components/ui/LoadingPanel";
import SectionCard from "@/components/ui/SectionCard";
import StatTile from "@/components/ui/StatTile";
import { useAppState } from "@/components/system/AppStateProvider";
import {
  brandCampaignOptions,
  campaignFlowSteps,
  creatorFormOptions,
  demoCampaignInput
} from "@/data/mockData";
import {
  generateAnalytics,
  generateCampaignStrategy,
  matchCreatorsToCampaign
} from "@/utils/aiEngine";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

const initialState = {
  goal: "Product launch",
  budget: "22000",
  category: "Fitness",
  targetAudience: "Wellness-focused women",
  geography: "India - Tier 2",
  desiredOutcome: "Sales"
};

const initialFilters = {
  niche: "All",
  minEngagement: "5.5",
  minConversion: "70"
};

const formatInr = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value || 0));

export default function BrandCampaignBuilder() {
  const { creatorSession, campaignSession, isHydrated, saveCampaignSession } = useAppState();
  const [form, setForm] = useState(initialState);
  const [discoveryFilters, setDiscoveryFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (isHydrated && campaignSession) {
      setForm(campaignSession.input);
      setDiscoveryFilters(campaignSession.discoveryFilters || initialFilters);
      setResult(campaignSession);
      return;
    }

    if (isHydrated && creatorSession && !campaignSession) {
      setForm((current) => ({
        ...current,
        category: creatorSession.profile.niche,
        targetAudience: creatorSession.insights.matchSignals.bestAudience,
        geography: "India - Tier 2"
      }));
      setDiscoveryFilters((current) => ({
        ...current,
        niche: creatorSession.profile.niche
      }));
    }
  }, [campaignSession, creatorSession, isHydrated]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setDiscoveryFilters((current) => ({ ...current, [name]: value }));
  };

  const loadDemoBrief = () => {
    setForm(demoCampaignInput);
    setDiscoveryFilters({
      niche: demoCampaignInput.category,
      minEngagement: "5.5",
      minConversion: "70"
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const matchedCreators = await matchCreatorsToCampaign(form, {
      creatorSession,
      discoveryFilters
    });
    const strategy = await generateCampaignStrategy(form, {
      creatorSession,
      discoveryFilters,
      matchedCreators
    });
    const analytics = await generateAnalytics(
      {
        input: form,
        matchedCreators,
        strategy
      },
      { creatorSession }
    );

    const nextResult = {
      input: form,
      discoveryFilters,
      matchedCreators,
      fullMatchPool: matchedCreators,
      strategy,
      analytics,
      generatedAt: new Date().toISOString()
    };

    setResult(nextResult);
    saveCampaignSession(nextResult, analytics);
    setLoading(false);
  };

  const contextNote = creatorSession
    ? `${creatorSession.profile.niche} creator intelligence is active. AI will bias matches toward that audience and content style.`
    : "No creator profile loaded yet. AI will search the wider creator pool.";

  const discoverySummary = useMemo(() => {
    if (!result?.matchedCreators?.length) {
      return "Set the brief, then AI will shortlist the strongest creators.";
    }

    return `${result.matchedCreators.length} creators shortlisted. Top fit: ${result.matchedCreators[0].name} at ${result.matchedCreators[0].matchPercent}%.`;
  }, [result]);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
      <div className="grid gap-6">
        <form className="surface-panel p-6 sm:p-7" onSubmit={handleSubmit}>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Brand onboarding</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
              Tell AI what you want
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate">
              One brief in. Strategy, creator fit, and expected results out.
            </p>
          </div>

          <div className="mb-6 rounded-3xl bg-teal-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Connected context</p>
            <p className="mt-2 text-sm leading-6 text-slate">{contextNote}</p>
          </div>

          <div className="grid gap-5">
            <label className="block text-sm font-semibold text-ink">
              Campaign goal
              <select name="goal" value={form.goal} onChange={handleChange} className={inputClassName}>
                {brandCampaignOptions.goals.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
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
                  {brandCampaignOptions.categories.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-sm font-semibold text-ink">
              Target audience
              <select
                name="targetAudience"
                value={form.targetAudience}
                onChange={handleChange}
                className={inputClassName}
              >
                {brandCampaignOptions.audiences.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-ink">
                Geography
                <select name="geography" value={form.geography} onChange={handleChange} className={inputClassName}>
                  {brandCampaignOptions.geographies.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-semibold text-ink">
                Desired outcome
                <select
                  name="desiredOutcome"
                  value={form.desiredOutcome}
                  onChange={handleChange}
                  className={inputClassName}
                >
                  {brandCampaignOptions.outcomes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] bg-ink p-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Live brief</p>
                <p className="mt-2 font-display text-2xl font-semibold">{form.goal}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Megaphone className="h-5 w-5 text-teal-200" />
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-white/75">Budget</span>
                <span className="text-sm font-semibold text-white">{formatInr(form.budget)}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-white/75">Category</span>
                <span className="text-sm font-semibold text-white">{form.category}</span>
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
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Sparkles className="h-4 w-4" />
              {loading ? "Matching creators..." : "Continue"}
            </button>
          </div>
        </form>

        <SectionCard title="Creator discovery" eyebrow="AI filter panel">
          <div className="grid gap-4">
            <label className="block text-sm font-semibold text-ink">
              Niche
              <select
                name="niche"
                value={discoveryFilters.niche}
                onChange={handleFilterChange}
                className={inputClassName}
              >
                <option value="All">All</option>
                {creatorFormOptions.niches.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-ink">
                Min engagement
                <select
                  name="minEngagement"
                  value={discoveryFilters.minEngagement}
                  onChange={handleFilterChange}
                  className={inputClassName}
                >
                  <option value="0">Any</option>
                  <option value="5.5">5.5%+</option>
                  <option value="6.5">6.5%+</option>
                  <option value="7.5">7.5%+</option>
                </select>
              </label>

              <label className="block text-sm font-semibold text-ink">
                Min conversion
                <select
                  name="minConversion"
                  value={discoveryFilters.minConversion}
                  onChange={handleFilterChange}
                  className={inputClassName}
                >
                  <option value="0">Any</option>
                  <option value="70">70+</option>
                  <option value="80">80+</option>
                  <option value="85">85+</option>
                </select>
              </label>
            </div>

            <div className="rounded-3xl bg-mist/80 p-5">
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-teal-700" />
                <p className="font-display text-xl font-semibold text-ink">Discovery summary</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate">{discoverySummary}</p>
            </div>
          </div>
        </SectionCard>
      </div>

      {loading ? (
        <LoadingPanel
          title="AI is shaping the campaign"
          steps={[
            "Reading creator and audience fit",
            "Ranking the best creators for this brief",
            "Forecasting views, CTR, and conversions"
          ]}
        />
      ) : result ? (
        <div className="grid gap-6">
          <SectionCard title="Campaign flow" eyebrow="Define - Design - Discover - Test - Analytics">
            <div className="grid gap-3 md:grid-cols-5">
              {campaignFlowSteps.map((step, index) => (
                <div
                  key={step}
                  className={`rounded-3xl p-4 ${
                    index < result.strategy.flow.length ? "bg-ink text-white" : "bg-mist text-ink"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">{step}</p>
                  <p className="mt-3 text-sm leading-6 text-white/80">
                    {result.strategy.flow[index]?.summary || "Ready"}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="grid gap-4 md:grid-cols-3">
            <StatTile
              label="Projected views"
              value={result.strategy.forecast.projectedViews}
              hint={result.strategy.contextSignal}
            />
            <StatTile
              label="Projected CTR"
              value={result.strategy.forecast.projectedCtr}
              hint={result.strategy.successMetric}
            />
            <StatTile
              label="Projected conversions"
              value={result.strategy.forecast.projectedConversions}
              hint="Forecast from creator fit and brief quality"
            />
          </div>

          <SectionCard
            title="AI campaign plan"
            eyebrow="Simple strategy"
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">AI says</p>
              <p className="mt-3 font-display text-2xl font-semibold">{result.strategy.headline}</p>
              <p className="mt-3 text-sm leading-7 text-white/80">{result.strategy.strategy}</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Ideal creator profile
                </p>
                <div className="mt-3 grid gap-2">
                  {result.strategy.idealCreatorProfile.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Expected outcomes</p>
                <div className="mt-3 grid gap-2">
                  {result.strategy.expectedOutcomes.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Deliverables</p>
                <div className="mt-3 grid gap-2">
                  {result.strategy.deliverables.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Timeline</p>
                <div className="mt-3 grid gap-3">
                  {result.strategy.timeline.map((item) => (
                    <div key={`${item.phase}-${item.date}`} className="rounded-2xl bg-mist px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-ink">{item.phase}</p>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">
                          {item.date}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Suggested creators" eyebrow="Dynamic matches">
            <div className="grid gap-4 md:grid-cols-2">
              {result.matchedCreators.map((creator) => (
                <article key={creator.id} className="rounded-3xl border border-teal-100 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{creator.name}</h3>
                      <p className="mt-1 text-sm text-slate">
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
                    <p>
                      <MapPinned className="mr-2 inline h-4 w-4 text-teal-700" />
                      {creator.predictedLift}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {creator.matchReasons.map((reason) => (
                      <span key={reason} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink">
                        {reason}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>
        </div>
      ) : (
        <SectionCard title="AI output" eyebrow="Connected campaign engine" className="flex items-center">
          <div className="grid gap-4">
            <div className="rounded-3xl border border-dashed border-teal-200 bg-mist/60 p-5">
              <p className="text-sm leading-7 text-slate">
                Submit the brief and AI will return the strategy, creator fit, timeline, and expected outcomes.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Define</p>
                <p className="mt-3 text-sm leading-6 text-slate">Goal, budget, category, audience.</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Discover</p>
                <p className="mt-3 text-sm leading-6 text-slate">AI ranks the best creator fits.</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Forecast</p>
                <p className="mt-3 text-sm leading-6 text-slate">Views, CTR, conversions, next action.</p>
              </div>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
