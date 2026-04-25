import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  DollarSign,
  Megaphone,
  Search,
  Sparkles,
  Target,
  Users
} from "lucide-react";

import LoadingPanel from "@/components/ui/LoadingPanel";
import SectionCard from "@/components/ui/SectionCard";
import StatTile from "@/components/ui/StatTile";
import { useAppState } from "@/components/system/AppStateProvider";
import { brandCampaignOptions, campaignFlowSteps, creatorFormOptions } from "@/data/mockData";
import {
  generateAnalytics,
  generateCampaignStrategy,
  matchCreatorsToCampaign
} from "@/utils/aiEngine";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-teal-100 bg-mist/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400 focus:bg-white";

const initialState = {
  goal: "Product launch",
  budget: "18000",
  targetAudience: "Gen Z shoppers"
};

const initialFilters = {
  niche: "All",
  minEngagement: "5.5",
  minConversion: "70"
};

const formatBudget = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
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
        targetAudience: creatorSession.insights.matchSignals.bestAudience || current.targetAudience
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
        matchedCreators: strategy.suggestedCreators,
        strategy
      },
      { creatorSession }
    );

    const nextResult = {
      input: form,
      discoveryFilters,
      matchedCreators: strategy.suggestedCreators,
      fullMatchPool: strategy.matchPool,
      strategy,
      analytics,
      generatedAt: new Date().toISOString()
    };

    setResult(nextResult);
    saveCampaignSession(nextResult, analytics);
    setLoading(false);
  };

  const contextNote = creatorSession
    ? `Using saved ${creatorSession.profile.niche.toLowerCase()} creator intelligence from the Creator Dashboard to improve campaign matching.`
    : "No saved creator profile yet. Matching will use the broader creator pool until one is generated.";

  const discoverySummary = useMemo(() => {
    if (!result?.fullMatchPool?.length) {
      return "Set your campaign inputs and discovery filters, then let AI surface the strongest creators.";
    }

    return `${result.fullMatchPool.length} creators were evaluated against the brief. ${result.matchedCreators.length} top matches are now shortlisted for execution.`;
  }, [result]);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
      <div className="grid gap-6">
        <form className="surface-panel p-6 sm:p-7" onSubmit={handleSubmit}>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Campaign engine</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
              Build the campaign brief
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate">
              Define the brief, let AI design the strategy, discover creators, test concepts, and prepare analytics.
            </p>
          </div>

          <div className="mb-6 rounded-3xl bg-teal-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">AI context</p>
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

            <label className="block text-sm font-semibold text-ink">
              Budget
              <input
                type="number"
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClassName}
                placeholder="15000"
              />
            </label>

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
          </div>

          <div className="mt-6 rounded-[28px] bg-ink p-5 text-white shadow-float">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
                  Live campaign snapshot
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">{form.goal}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Megaphone className="h-5 w-5 text-teal-200" />
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-4 w-4 text-teal-200" />
                  <span className="text-sm text-white/75">Budget</span>
                </div>
                <span className="text-sm font-semibold text-white">{formatBudget(form.budget)}</span>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <Target className="h-4 w-4 text-teal-200" />
                  <span className="text-sm text-white/75">Audience</span>
                </div>
                <span className="text-right text-sm font-semibold text-white">{form.targetAudience}</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? "Matching with best campaigns..." : "Generate connected campaign"}
          </button>
        </form>

        <SectionCard title="Creator discovery panel" eyebrow="CRM filters">
          <div className="grid gap-4">
            <label className="block text-sm font-semibold text-ink">
              Niche filter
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
                Min engagement rate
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
                Min conversion score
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
          title="Campaign AI is connecting creator, brand, and analytics context"
          steps={[
            "Define the brief and shape the creative direction",
            "Discover creators using live creator intelligence",
            "Prepare testing plan and analytics forecast"
          ]}
        />
      ) : result ? (
        <div className="grid gap-6">
          <SectionCard title="Campaign engine flow" eyebrow="Define · Design · Discover · Test · Analytics">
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
                    {result.strategy.flow[index]?.summary || "Ready when the AI brief is generated."}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="grid gap-4 md:grid-cols-3">
            <StatTile label="Projected views" value={result.strategy.forecast.projectedViews} hint={result.strategy.contextSignal} />
            <StatTile label="Projected CTR" value={result.strategy.forecast.projectedCtr} hint={result.strategy.successMetric} />
            <StatTile label="Projected conversions" value={result.strategy.forecast.projectedConversions} hint="Forecasted from matched creators and campaign goal." />
          </div>

          <SectionCard
            title={result.strategy.headline}
            eyebrow="AI strategy"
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
            <div className="rounded-3xl border border-teal-100 bg-mist/80 p-5">
              <p className="text-sm leading-7 text-slate">{result.strategy.strategy}</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Creative direction</p>
                <p className="mt-3 text-sm leading-7 text-slate">{result.strategy.creativeDirection}</p>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Platform mix</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.strategy.platformMix.map((platform) => (
                    <span key={platform} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink">
                      {platform}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate">{result.strategy.audiencePulse}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Deliverables</p>
                <div className="mt-3 grid gap-3">
                  {result.strategy.deliverables.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Testing plan</p>
                <div className="mt-3 grid gap-3">
                  {result.strategy.testingPlan.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Suggested creators" eyebrow="Dynamic creator match">
            <div className="grid gap-4 md:grid-cols-2">
              {result.matchedCreators.map((creator) => (
                <article key={creator.id} className="rounded-3xl border border-teal-100 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 font-display text-lg font-semibold text-teal-800">
                      {creator.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                      <Users className="h-3.5 w-3.5" />
                      {creator.fit}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-xl font-semibold text-ink">{creator.name}</h3>
                    <p className="mt-1 text-sm text-slate">
                      {creator.niche} · {creator.followers} followers
                    </p>
                  </div>

                  <div className="mt-4 grid gap-2 text-sm text-slate">
                    <p>{creator.vibe}</p>
                    <p>{creator.audience}</p>
                    <p>{creator.engagementRate}% engagement</p>
                    <p>{creator.conversionScore}/100 conversion score</p>
                    <p>{creator.estimatedCost} estimated cost</p>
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

            <div className="mt-5 rounded-3xl border border-teal-100 bg-mist/70 p-5">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-teal-700" />
                <p className="font-display text-xl font-semibold text-ink">Analytics preview</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate">
                If this campaign moves into execution now, Creator OS expects {result.analytics.analytics[0].value} views,
                {` ${result.analytics.analytics[1].value} engagement, ${result.analytics.analytics[2].value} CTR, and ${result.analytics.analytics[3].value} conversions.`}
              </p>
            </div>
          </SectionCard>
        </div>
      ) : (
        <SectionCard title="AI output panel" eyebrow="Connected campaign engine" className="flex items-center">
          <div className="grid gap-4">
            <div className="rounded-3xl border border-dashed border-teal-200 bg-mist/60 p-5">
              <p className="text-sm leading-7 text-slate">
                Submit the brief to generate the full campaign engine: strategy, creator discovery, testing plan,
                and analytics forecast.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Define</p>
                <p className="mt-3 text-sm leading-6 text-slate">Clarify goal, budget, audience, and outcome.</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Discover</p>
                <p className="mt-3 text-sm leading-6 text-slate">Filter creators by niche, engagement, and conversion score.</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Analytics</p>
                <p className="mt-3 text-sm leading-6 text-slate">Preview views, CTR, conversions, and next-step actions.</p>
              </div>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
