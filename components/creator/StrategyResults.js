import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  Flame,
  Sparkles,
  Trophy
} from "lucide-react";

import SectionCard from "@/components/ui/SectionCard";
import { useAppState } from "@/components/system/AppStateProvider";

const formatInr = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Math.round(value));

const parseAmount = (value) => {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const buildDashboardTasks = (growthTasks = []) => {
  const postTask = growthTasks.find((task) => task.id === "post-reel");
  const productTask = growthTasks.find((task) => task.id === "try-brand-angle");
  const fallbackTasks = growthTasks.slice(0, 2);
  const sourceTasks = [postTask, productTask].filter(Boolean).length ? [postTask, productTask] : fallbackTasks;

  return sourceTasks.filter(Boolean).map((task, index) => ({
    ...task,
    label: index === 0 ? "Post reel" : "Try product content",
    displayXp: index === 0 ? 10 : 20
  }));
};

const buildOpportunityRange = (bestBrand, monetization) => {
  if (bestBrand?.estimatedRange) {
    return bestBrand.estimatedRange;
  }

  if (monetization?.monthlyRange) {
    return monetization.monthlyRange;
  }

  const value = parseAmount(bestBrand?.estimatedValue);

  if (!value) {
    return "";
  }

  return `${formatInr(Math.round(value * 0.85))} - ${formatInr(Math.round(value * 2.2))}`;
};

export default function StrategyResults({ creatorSession, campaignSession }) {
  const { toggleCreatorTask } = useAppState();
  const { insights } = creatorSession;
  const bestBrand = insights.brandMatches[0];
  const dashboardTasks = buildDashboardTasks(insights.growthTasks);
  const primaryTask = dashboardTasks.find((task) => task.id === "post-reel") || dashboardTasks[0];
  const nextTask = dashboardTasks.find((task) => !task.done) || primaryTask;
  const completedTasks = dashboardTasks.filter((task) => task.done).length;
  const opportunityRange = buildOpportunityRange(bestBrand, insights.monetization);
  const actionLine =
    primaryTask && insights.contentStrategy?.bestTime && insights.contentStrategy?.expectedLift
      ? `Post today at ${insights.contentStrategy.bestTime} -> ${insights.contentStrategy.expectedLift} engagement`
      : insights.contentStrategy?.recommendation || "Post today for your next growth spike";
  const progressCopy =
    completedTasks === dashboardTasks.length
      ? `Nice. Your ${insights.gamification.streakDays}-day streak is safe today.`
      : `${dashboardTasks.length - completedTasks} task left to keep your streak alive.`;
  const opportunityCtaLabel = campaignSession ? "Open deal" : "Accept deal";

  return (
    <div className="grid gap-5">
      <section className="rounded-[32px] bg-ink p-6 text-white shadow-float sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-200">AI action</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {actionLine}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-white/75">
              {insights.contentStrategy.why || insights.contentStrategy.nextPost}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-teal-200" />
            {insights.contentStrategy.expectedLift || insights.contentStrategy.bestFormats?.[0]?.lift || "+20%"}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => primaryTask && !primaryTask.done && toggleCreatorTask(primaryTask.id)}
            disabled={!primaryTask || primaryTask.done}
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {primaryTask?.done ? "Done today" : "Do this now"}
          </button>

          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-3 text-sm font-semibold text-white">
            {insights.contentStrategy.contentType || insights.contentPerformance.bestPerformingContentTypes[0]}
          </span>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr]">
        <SectionCard title="Today tasks" eyebrow="Small wins">
          <div className="grid gap-3">
            {dashboardTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleCreatorTask(task.id)}
                className={`flex items-center justify-between rounded-3xl border p-4 text-left transition ${
                  task.done
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-teal-100 bg-white hover:-translate-y-0.5 hover:border-teal-200 hover:bg-mist"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                      task.done ? "bg-emerald-100 text-emerald-700" : "bg-mist text-teal-700"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{task.label}</p>
                    <p className="mt-1 text-xs font-medium text-slate">{task.done ? "Done" : "Tap to complete"}</p>
                  </div>
                </div>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700">
                  +{task.displayXp} XP
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => nextTask && !nextTask.done && toggleCreatorTask(nextTask.id)}
            disabled={!nextTask || nextTask.done}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {nextTask?.done ? "All tasks done" : "Complete next task"}
          </button>
        </SectionCard>

        <SectionCard title={`Level ${insights.gamification.level}: ${insights.gamification.label}`} eyebrow="Progress">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-mist p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">XP</p>
              <p className="mt-2 text-lg font-semibold text-ink">{insights.gamification.xp}</p>
            </div>
            <div className="rounded-3xl bg-mist p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Streak</p>
              <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-ink">
                <Flame className="h-4 w-4 text-teal-700" />
                {insights.gamification.streakDays} days
              </p>
            </div>
            <div className="rounded-3xl bg-mist p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Today</p>
              <p className="mt-2 text-lg font-semibold text-ink">
                {completedTasks}/{dashboardTasks.length} done
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-[28px] border border-teal-100 bg-white p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-ink">Progress to {insights.gamification.nextLevelLabel}</p>
              <p className="text-sm font-semibold text-teal-700">{insights.gamification.progressToNext}%</p>
            </div>
            <div className="mt-3 h-2 rounded-full bg-mist">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-300"
                style={{ width: `${insights.gamification.progressToNext}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-slate">{progressCopy}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => nextTask && !nextTask.done && toggleCreatorTask(nextTask.id)}
              disabled={!nextTask || nextTask.done}
              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Keep streak
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-700">
              <Trophy className="h-4 w-4" />
              {insights.gamification.unlocks}
            </span>
          </div>
        </SectionCard>
      </div>

      {bestBrand ? (
        <SectionCard
          title="Opportunities"
          eyebrow="Best deal today"
          action={
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              {bestBrand.matchPercent}% match
            </span>
          }
        >
          <div className="rounded-[28px] border border-teal-100 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink">{bestBrand.brand}</h3>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-mist px-3 py-2 text-sm font-semibold text-ink">
                  <BadgeIndianRupee className="h-4 w-4 text-teal-700" />
                  {opportunityRange}
                </p>
              </div>

              <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-700">
                {bestBrand.matchPercent}% fit
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm text-slate">{bestBrand.reason}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/brand-builder"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
              >
                {opportunityCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <span className="inline-flex items-center rounded-full bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-700">
                AI will carry this match forward
              </span>
            </div>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
