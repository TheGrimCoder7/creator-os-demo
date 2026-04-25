import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarRange,
  Clock3,
  TrendingUp,
  Users
} from "lucide-react";

import SectionCard from "@/components/ui/SectionCard";
import StatTile from "@/components/ui/StatTile";

export default function StrategyResults({ creatorSession, campaignSession }) {
  const { profile, insights, contentPlan } = creatorSession;
  const formattedFollowers = Number(profile.followers || 0).toLocaleString();
  const campaignConnection =
    campaignSession && insights.matchSignals.bestAudience === campaignSession.input.targetAudience
      ? `This creator profile directly aligns with the current ${campaignSession.input.targetAudience.toLowerCase()} campaign.`
      : `Creator OS will use this profile to bias future brand matching toward ${insights.matchSignals.bestAudience?.toLowerCase() || "the strongest-fit audience"} campaigns.`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatTile label="Creator niche" value={profile.niche} hint={insights.tone} />
        <StatTile
          label="Follower base"
          value={formattedFollowers}
          hint={insights.reachBand}
        />
        <StatTile
          label="Purchase intent"
          value={`${insights.audienceInsights.purchaseIntentScore}/100`}
          hint="AI-estimated sponsor readiness for product-driven content."
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard
          title="Audience intelligence"
          eyebrow="Influencer intelligence"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <Users className="mr-1 inline h-3.5 w-3.5" />
              {insights.audienceInsights.ageGroup}
            </span>
          }
        >
          <div className="grid gap-4">
            <div className="rounded-3xl border border-teal-100 bg-mist/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Primary audience</p>
              <p className="mt-3 text-sm leading-7 text-slate">{insights.audienceInsights.primaryAudience}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Interests</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {insights.audienceInsights.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Best brand categories
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {insights.matchSignals.bestBrandCategories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Content performance"
          eyebrow="AI signals"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <TrendingUp className="mr-1 inline h-3.5 w-3.5" />
              {insights.contentPerformance.avgEngagementRate} avg engagement
            </span>
          }
        >
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Best content types
                </p>
                <div className="mt-3 grid gap-2">
                  {insights.contentPerformance.bestPerformingContentTypes.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm font-semibold text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Optimal posting times
                </p>
                <div className="mt-3 grid gap-2">
                  {insights.contentPerformance.optimalPostingTimes.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm font-semibold text-ink">
                      <Clock3 className="mr-2 inline h-3.5 w-3.5 text-teal-700" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-mist/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Growth suggestions</p>
              <div className="mt-3 grid gap-2">
                {insights.growthSuggestions.map((suggestion) => (
                  <div key={suggestion} className="rounded-2xl bg-white px-4 py-3 text-sm text-ink">
                    {suggestion}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="Weekly content plan"
          eyebrow="Content strategy"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <CalendarRange className="mr-1 inline h-3.5 w-3.5" />
              Campaign ready
            </span>
          }
        >
          <div className="grid gap-3">
            {contentPlan.weeklyPlan.map((item) => (
              <div
                key={`${item.day}-${item.title}`}
                className="grid gap-3 rounded-3xl border border-teal-100 bg-mist/80 p-4 sm:grid-cols-[96px_1fr_auto] sm:items-center"
              >
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  {item.day}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-slate">
                    {item.channel} · hook: {item.hook}
                  </p>
                </div>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate">Scheduled</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="System connection" eyebrow="Shared AI memory">
          <div className="grid gap-4">
            <div className="rounded-3xl bg-ink p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Creator to campaign</p>
              <p className="mt-3 text-sm leading-7 text-white/80">{campaignConnection}</p>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Campaign readiness</p>
              <p className="mt-3 font-display text-3xl font-semibold text-ink">
                {contentPlan.campaignReadiness}/100
              </p>
              <p className="mt-2 text-sm text-slate">{contentPlan.narrativeAngle}</p>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-mist/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Content pillars</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {contentPlan.contentPillars.map((pillar) => (
                  <span key={pillar} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <SectionCard title="Content ideas" eyebrow="What to publish next">
          <div className="grid gap-4 md:grid-cols-3">
            {contentPlan.contentIdeas.map((idea) => (
              <article
                key={idea.title}
                className="flex h-full flex-col rounded-3xl border border-teal-100 bg-gradient-to-br from-white to-teal-50/60 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Idea</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{idea.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate">{idea.summary}</p>
                <div className="mt-4 rounded-2xl bg-white px-3 py-2 text-xs font-semibold text-ink">
                  Angle: {idea.angle}
                </div>
                <div className="mt-2 rounded-2xl bg-white px-3 py-2 text-xs font-semibold text-ink">
                  {idea.impact}
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Suggested brand deals"
          eyebrow="Monetization"
          action={
            <Link
              href="/brand-builder"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              Open brand builder
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          <div className="grid gap-3">
            {contentPlan.suggestedBrandDeals.map((deal) => (
              <div
                key={deal.brand}
                className="rounded-3xl border border-teal-100 bg-gradient-to-r from-white to-mist p-5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-ink">{deal.brand}</p>
                    <p className="mt-1 text-sm text-slate">{deal.angle}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    {deal.fit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
