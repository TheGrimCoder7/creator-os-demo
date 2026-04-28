import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  Clock3,
  Flame,
  Gem,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users
} from "lucide-react";

import SectionCard from "@/components/ui/SectionCard";
import StatTile from "@/components/ui/StatTile";
import { useAppState } from "@/components/system/AppStateProvider";

const audiencePillClass = "rounded-full bg-mist px-3 py-2 text-xs font-semibold text-ink";

export default function StrategyResults({ creatorSession, campaignSession }) {
  const { toggleCreatorTask } = useAppState();
  const { profile, insights, contentPlan } = creatorSession;
  const bestBrand = insights.brandMatches[0];
  const leadTask = insights.growthTasks.find((task) => !task.done) || insights.growthTasks[0];
  const topCampaignNote = campaignSession
    ? `Current brand brief is already using your ${profile.niche.toLowerCase()} signals.`
    : `Your ${profile.niche.toLowerCase()} signals will carry into brand matching next.`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatTile
          label="Level"
          value={insights.gamification.label}
          hint={`${insights.gamification.xp} XP · ${insights.gamification.streakDays}-day streak`}
        />
        <StatTile
          label="Brand Ready"
          value={`${insights.gamification.brandReadyPercent}%`}
          hint={insights.gamification.unlocks}
        />
        <StatTile
          label="Earning Potential"
          value={insights.monetization.estimatedEarningPotential}
          hint={insights.monetization.improveToUnlock}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard
          title="What to do next"
          eyebrow="AI growth coach"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <Sparkles className="mr-1 inline h-3.5 w-3.5" />
              Personalized
            </span>
          }
        >
          <div className="rounded-[28px] bg-ink p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Post next</p>
            <p className="mt-3 font-display text-2xl font-semibold">{contentPlan.whatToPostNext.title}</p>
            <p className="mt-3 text-sm text-white/80">{insights.contentStrategy.nextPost}</p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Why it works</p>
              <div className="mt-3 grid gap-3">
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                  <Clock3 className="mr-2 inline h-4 w-4 text-teal-700" />
                  Best time: {insights.contentStrategy.bestTime}
                </div>
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                  <TrendingUp className="mr-2 inline h-4 w-4 text-teal-700" />
                  Best style: {insights.contentStrategy.worksBest}
                </div>
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                  <Users className="mr-2 inline h-4 w-4 text-teal-700" />
                  Tone: {insights.contentStrategy.languageStyle}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Wow moments</p>
              <div className="mt-3 grid gap-3">
                {insights.wowMoments.map((item) => (
                  <div key={item} className="rounded-2xl bg-teal-50 px-4 py-3 text-sm font-semibold text-ink">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Audience snapshot"
          eyebrow="Instagram intelligence"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <Target className="mr-1 inline h-3.5 w-3.5" />
              {insights.audienceSummary.purchaseIntentScore}/100 intent
            </span>
          }
        >
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Age</p>
                <p className="mt-3 text-lg font-semibold text-ink">{insights.audienceSummary.age}</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Gender</p>
                <p className="mt-3 text-lg font-semibold text-ink">{insights.audienceSummary.gender}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Cities</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {insights.audienceSummary.topCities.map((city) => (
                  <span key={city} className={audiencePillClass}>
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Active hours</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {insights.audienceSummary.activeHours.map((hour) => (
                    <span key={hour} className={audiencePillClass}>
                      {hour}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Buying power</p>
                <p className="mt-3 text-lg font-semibold text-ink">{insights.audienceSummary.buyingPower}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                  Best for {insights.monetization.bestBrandCategories[0]}
                </p>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <SectionCard
          title="Brand matches"
          eyebrow="Who should pay you"
          action={
            <Link
              href="/brand-builder"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              Open brand side
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          <div className="grid gap-3">
            {insights.brandMatches.map((match) => (
              <article key={match.brand} className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-ink">{match.brand}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate">{match.category}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    {match.matchPercent}% match
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate">{match.reason}</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-mist px-3 py-2 text-xs font-semibold text-ink">
                  <BadgeIndianRupee className="h-3.5 w-3.5 text-teal-700" />
                  {match.estimatedValue}
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Daily tasks" eyebrow="Earn more faster">
          <div className="rounded-3xl bg-teal-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Lead task</p>
                <p className="mt-2 text-lg font-semibold text-ink">{leadTask.label}</p>
              </div>
              <div className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-teal-700">
                +{leadTask.xp} XP
              </div>
            </div>
            <p className="mt-3 text-sm text-slate">{leadTask.why}</p>
          </div>

            <div className="mt-5 grid gap-3">
              {insights.growthTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleCreatorTask(task.id)}
                className={`flex items-center justify-between rounded-3xl border p-4 text-left transition ${
                  task.done
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-teal-100 bg-white hover:border-teal-200 hover:bg-mist"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-9 w-9 items-center justify-center rounded-2xl ${
                      task.done ? "bg-emerald-100 text-emerald-700" : "bg-mist text-teal-700"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{task.label}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate">{task.why}</p>
                  </div>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700">
                  +{task.xp} XP
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-3xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <Flame className="h-5 w-5 text-teal-700" />
              <p className="font-display text-xl font-semibold text-ink">
                {insights.gamification.progressToNext}% to {insights.gamification.nextLevelLabel}
              </p>
            </div>
            <div className="mt-4 h-2 rounded-full bg-mist">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-300"
                style={{ width: `${insights.gamification.progressToNext}%` }}
              />
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <SectionCard title="This week" eyebrow="Simple plan">
          <div className="grid gap-3">
            {contentPlan.weeklyPlan.map((item) => (
              <article
                key={`${item.day}-${item.title}`}
                className="grid gap-3 rounded-3xl border border-teal-100 bg-white p-4 sm:grid-cols-[80px_1fr]"
              >
                <div className="rounded-full bg-mist px-3 py-1 text-center text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  {item.day}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                    {item.channel} at {item.time}
                  </p>
                  <p className="mt-2 text-sm text-slate">{item.why}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Content ideas" eyebrow="Easy wins">
          <div className="grid gap-4">
            {contentPlan.contentIdeas.map((idea) => (
              <article key={idea.title} className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-ink">{idea.title}</h3>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    {idea.metric}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate">{idea.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className={audiencePillClass}>{idea.angle}</span>
                  <span className={audiencePillClass}>{idea.impact}</span>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="System connection" eyebrow="Shared AI memory">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-teal-100 bg-white p-5">
            <Users className="h-5 w-5 text-teal-700" />
            <p className="mt-3 text-sm font-semibold text-ink">Audience</p>
            <p className="mt-2 text-sm text-slate">{insights.audienceSummary.age}</p>
          </div>
          <div className="rounded-3xl border border-teal-100 bg-white p-5">
            <Gem className="h-5 w-5 text-teal-700" />
            <p className="mt-3 text-sm font-semibold text-ink">Next unlock</p>
            <p className="mt-2 text-sm text-slate">{topCampaignNote}</p>
          </div>
          <div className="rounded-3xl border border-teal-100 bg-white p-5">
            <Trophy className="h-5 w-5 text-teal-700" />
            <p className="mt-3 text-sm font-semibold text-ink">Unlock</p>
            <p className="mt-2 text-sm text-slate">{insights.gamification.unlocks}</p>
          </div>
        </div>
        {bestBrand ? (
          <div className="mt-5 rounded-3xl bg-ink p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Best current fit</p>
            <p className="mt-3 text-lg font-semibold">{bestBrand.brand}</p>
            <p className="mt-2 text-sm text-white/80">{bestBrand.reason}</p>
          </div>
        ) : null}
      </SectionCard>
    </div>
  );
}
