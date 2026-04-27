import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDashed,
  Flame,
  MessageSquare,
  Sparkles,
  Target,
  Trophy,
  Users
} from "lucide-react";

import LoadingPanel from "@/components/ui/LoadingPanel";
import SectionCard from "@/components/ui/SectionCard";
import { useAppState } from "@/components/system/AppStateProvider";
import { generateAnalytics } from "@/utils/aiEngine";

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Active: "bg-teal-50 text-teal-700",
  Completed: "bg-emerald-50 text-emerald-700"
};

const phaseStyles = {
  Done: "bg-emerald-50 text-emerald-700",
  "In progress": "bg-teal-50 text-teal-700",
  Upcoming: "bg-slate-100 text-slate-600"
};

export default function CampaignWorkspaceView() {
  const {
    creatorSession,
    campaignSession,
    workspaceSession,
    saveWorkspaceSession,
    toggleWorkspaceChecklist
  } = useAppState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const hydrateWorkspace = async () => {
      if (workspaceSession || !campaignSession) {
        return;
      }

      setLoading(true);
      const snapshot = await generateAnalytics(campaignSession, {
        creatorSession
      });

      if (!cancelled) {
        saveWorkspaceSession(snapshot);
        setLoading(false);
      }
    };

    hydrateWorkspace();

    return () => {
      cancelled = true;
    };
  }, [campaignSession, creatorSession, saveWorkspaceSession, workspaceSession]);

  if (loading) {
    return (
      <LoadingPanel
        title="AI is preparing the live workspace"
        steps={[
          "Connecting creator and brand memory",
          "Setting timeline and deliverables",
          "Refreshing views, CTR, and conversions"
        ]}
      />
    );
  }

  if (!workspaceSession) {
    return (
      <SectionCard title="Workspace is waiting" eyebrow="Step 3">
        <div className="grid gap-4">
          <div className="rounded-3xl border border-dashed border-teal-200 bg-mist/70 p-5">
            <p className="text-sm leading-7 text-slate">
              Start with a creator profile and a brand brief. AI will connect both sides and build the workspace for you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/creator"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              Open creator flow
            </Link>
            <Link
              href="/brand-builder"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
            >
              Open brand flow
            </Link>
          </div>
        </div>
      </SectionCard>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard
          title={workspaceSession.campaignName}
          eyebrow="Live campaign workspace"
          action={
            <span className={`rounded-full px-4 py-2 text-sm font-semibold ${statusStyles[workspaceSession.status]}`}>
              {workspaceSession.status}
            </span>
          }
        >
          <div className="rounded-[28px] bg-ink p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">AI summary</p>
            <p className="mt-3 text-sm leading-7 text-white/80">{workspaceSession.overview}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                {workspaceSession.phase}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                {workspaceSession.launchWindow}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                {workspaceSession.owner}
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-4">
            {workspaceSession.analytics.map((metric) => (
              <div key={metric.label} className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-sm font-medium text-slate">{metric.label}</p>
                <p className="mt-3 font-display text-3xl font-semibold text-ink">{metric.value}</p>
                <p className="mt-2 text-sm font-semibold text-teal-700">{metric.change}</p>
                <p className="mt-1 text-xs text-slate">{metric.hint}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Rewards" eyebrow="Gamified progress">
          <div className="grid gap-4">
            <div className="rounded-3xl bg-teal-50 p-5">
              <div className="flex items-center gap-3">
                <Trophy className="h-5 w-5 text-teal-700" />
                <p className="font-display text-xl font-semibold text-ink">
                  +{workspaceSession.rewards.xpEarned} XP earned
                </p>
              </div>
              <p className="mt-3 text-sm text-slate">{workspaceSession.rewards.unlocked}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-center gap-3">
                  <Flame className="h-5 w-5 text-teal-700" />
                  <p className="text-sm font-semibold text-ink">Streak</p>
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-ink">
                  {workspaceSession.rewards.streakDays} days
                </p>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-teal-700" />
                  <p className="text-sm font-semibold text-ink">Next unlock</p>
                </div>
                <p className="mt-3 text-lg font-semibold text-ink">{workspaceSession.rewards.nextMilestone}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-ink">Brand ready progress</p>
                <p className="text-sm font-semibold text-teal-700">
                  {workspaceSession.rewards.brandReadyPercent}%
                </p>
              </div>
              <div className="mt-3 h-2 rounded-full bg-mist">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-300"
                  style={{ width: `${workspaceSession.rewards.brandReadyPercent}%` }}
                />
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard title="What to do next" eyebrow="AI operations coach">
          <div className="grid gap-3">
            {workspaceSession.nextActions.map((action) => (
              <div key={action} className="rounded-3xl border border-teal-100 bg-white p-4">
                <p className="text-sm font-semibold text-ink">{action}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-3xl border border-teal-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-teal-700" />
              <p className="font-display text-xl font-semibold text-ink">{workspaceSession.health.headline}</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate">{workspaceSession.health.summary}</p>
          </div>
        </SectionCard>

        <SectionCard title="Status tracker" eyebrow="Execution pulse">
          <div className="grid gap-3">
            {workspaceSession.statusTracker.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-3xl border border-teal-100 bg-white p-4">
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${phaseStyles[item.state]}`}>
                  {item.state}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {workspaceSession.health.metrics.map((metric) => (
              <div key={metric.label} className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-teal-700">{metric.label}</p>
                <p className="mt-3 font-display text-2xl font-semibold text-ink">{metric.value}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
        <SectionCard title="Timeline" eyebrow="Simple view">
          <div className="grid gap-3">
            {workspaceSession.timelineView.map((item) => (
              <div key={`${item.phase}-${item.date}`} className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-display text-xl font-semibold text-ink">{item.phase}</p>
                  <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate">
                    {item.date}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate">{item.summary}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Deliverables" eyebrow="Tap to mark done">
          <div className="grid gap-3">
            {workspaceSession.deliverablesChecklist.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => toggleWorkspaceChecklist(item.label)}
                className={`flex items-center justify-between rounded-3xl border p-4 text-left transition ${
                  item.done
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-teal-100 bg-white hover:border-teal-200 hover:bg-mist"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                      item.done ? "bg-emerald-100 text-emerald-700" : "bg-mist text-teal-700"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">{item.owner}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.done ? "bg-white text-emerald-700" : "bg-mist text-slate"
                  }`}
                >
                  {item.done ? "Done" : "Open"}
                </span>
              </button>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard title="Analytics" eyebrow="Views - engagement - CTR - conversions">
          <div className="grid gap-5">
            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-teal-700" />
                <p className="font-display text-xl font-semibold text-ink">Channel performance</p>
              </div>
              <div className="mt-5 grid gap-4">
                {workspaceSession.channelPerformance.map((channel) => (
                  <div key={channel.channel} className="rounded-3xl bg-mist/80 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-ink">{channel.channel}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate">
                          {channel.views} views - {channel.ctr} CTR
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700">
                        {channel.share}% share
                      </span>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-white">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-300"
                        style={{ width: `${channel.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-teal-700" />
                <p className="font-display text-xl font-semibold text-ink">Conversion funnel</p>
              </div>
              <div className="mt-5 grid gap-3">
                {workspaceSession.funnel.map((item) => (
                  <div key={item.stage} className="rounded-3xl bg-mist/80 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-ink">{item.stage}</p>
                      <p className="text-sm font-medium text-slate">{item.value}</p>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-ink to-teal-400"
                        style={{ width: `${item.width}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Creator performance" eyebrow="Shared execution view">
          <div className="grid gap-4">
            {workspaceSession.creatorPerformance.map((creator) => (
              <article key={creator.name} className="rounded-3xl border border-teal-100 bg-white p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">{creator.name}</p>
                    <p className="mt-2 text-sm text-slate">{creator.content}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    {creator.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">Views</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{creator.views}</p>
                  </div>
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">Engagement</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{creator.engagement}</p>
                  </div>
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">CTR</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{creator.ctr}</p>
                  </div>
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">Conversions</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{creator.conversions}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
        <div className="grid gap-6">
          <SectionCard title="Creator roster" eyebrow="Who is assigned">
            <div className="grid gap-4">
              {workspaceSession.creators.map((creator) => (
                <article key={creator.handle} className="rounded-3xl border border-teal-100 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-xl font-semibold text-ink">{creator.name}</p>
                      <p className="mt-1 text-sm text-slate">{creator.handle}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[creator.status]}`}>
                      {creator.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {creator.deliverables.map((item) => (
                      <span key={item} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl bg-mist/80 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate">Current state</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{creator.assetState}</p>
                    <p className="mt-1 text-xs text-slate">Due: {creator.due}</p>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Comments" eyebrow="Shared feed">
            <div className="grid gap-3">
              {workspaceSession.comments.map((comment) => (
                <article key={`${comment.author}-${comment.message}`} className="rounded-3xl border border-teal-100 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-teal-100">
                      <MessageSquare className="h-4 w-4 text-teal-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{comment.author}</p>
                      <p className="mt-2 text-sm leading-6 text-slate">{comment.message}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>
        </div>

        <SectionCard title="Activity and board" eyebrow="Live operations">
          <div className="grid gap-4">
            {workspaceSession.activity.map((item) => (
              <article key={`${item.title}-${item.time}`} className="rounded-3xl border border-teal-100 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-teal-100">
                    <CircleDashed className="h-4 w-4 text-teal-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <div className="mt-2 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate">
                      <span>{item.owner}</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            {Object.entries(workspaceSession.board).map(([column, tasks]) => (
              <div key={column} className="rounded-3xl border border-teal-100 bg-mist/70 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-700" />
                    <p className="font-display text-xl font-semibold text-ink">{column}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate">
                    {tasks.length}
                  </span>
                </div>

                <div className="grid gap-3">
                  {tasks.map((task) => (
                    <article key={task.title} className="rounded-3xl bg-white p-4 shadow-sm">
                      <p className="text-sm font-semibold text-ink">{task.title}</p>
                      <div className="mt-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-slate">
                        <span>{task.owner}</span>
                        <span>{task.due}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Link
              href="/brand-builder"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              Refine campaign brief
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
