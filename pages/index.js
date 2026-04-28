import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  Flame,
  Sparkles,
  TrendingUp,
  Users
} from "lucide-react";

import {
  landingActivityFeed,
  landingPreviewCards,
  tractionStats
} from "@/data/mockData";
import { useAppState } from "@/components/system/AppStateProvider";

const problemPoints = [
  "Creators do not know what to post next",
  "Brand deals feel random",
  "Growth and earnings stay disconnected"
];

const solutionPoints = [
  "Upload insights",
  "Get one clear post action",
  "See your best earning match"
];

const previewSignals = [
  {
    label: "AI action",
    value: "Post today at 10 PM",
    note: "+28% engagement"
  },
  {
    label: "Top brand fit",
    value: "MyProtein",
    note: "92% match"
  },
  {
    label: "Earning range",
    value: "₹15K-₹40K",
    note: "Auto-generated"
  }
];

export default function LandingPage() {
  const router = useRouter();
  const { startDemo } = useAppState();
  const [isLoading, setIsLoading] = useState(false);

  const handleStartDemo = async () => {
    if (isLoading) {
      return;
    }

    setIsLoading(true);
    await startDemo();
    setIsLoading(false);
    router.push("/creator");
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-14 h-72 w-72 rounded-full bg-teal-100 blur-3xl" />
        <div className="absolute right-[10%] top-28 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <header className="glass-panel rounded-[30px] px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-float">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Creator OS</p>
                <p className="text-sm text-slate">AI coach for growth and earnings</p>
              </div>
            </Link>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleStartDemo}
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
              >
                {isLoading ? "Preparing demo..." : "Try Demo"}
              </button>
              <Link
                href="/creator"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:bg-teal-50"
              >
                Upload Insights
              </Link>
            </div>
          </div>
        </header>

        <section className="grid gap-10 pb-14 pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
              AI Growth Coach
            </span>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              We tell you exactly what to post to grow and earn
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
              Upload your insights. Get one next move. Unlock better brand deals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleStartDemo}
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
              >
                {isLoading ? "Preparing demo..." : "Try Demo"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/creator"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
              >
                Upload Insights
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {tractionStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-teal-100 bg-white p-4 shadow-soft">
                  <p className="text-2xl font-semibold text-ink">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-panel p-6 sm:p-7">
            <div className="rounded-[28px] bg-ink p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">60 sec demo</p>
              <h2 className="mt-3 font-display text-2xl font-semibold">Creator loaded. Strategy ready. Deal found.</h2>
              <div className="mt-5 grid gap-3">
                {previewSignals.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/10 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-white/70">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[28px] border border-teal-100 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <BadgeIndianRupee className="h-4 w-4 text-teal-700" />
                Live activity
              </div>
              <div className="mt-4 grid gap-3">
                {landingActivityFeed.map((item, index) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl bg-mist px-4 py-3">
                    <p className="text-sm font-medium text-ink">{item}</p>
                    <span className="text-xs font-semibold text-teal-700">
                      {index === 0 ? "Now" : index === 1 ? "2 min ago" : "8 min ago"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 pb-12 lg:grid-cols-[0.92fr_1.08fr]">
          <article className="surface-panel p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Problem</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">Most creators guess.</h2>
            <div className="mt-5 grid gap-3">
              {problemPoints.map((item) => (
                <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm font-medium text-ink">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="surface-panel p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Solution</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">One AI system. One next move.</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {solutionPoints.map((item, index) => (
                <div key={item} className="rounded-3xl border border-teal-100 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700">
                    {index + 1}
                  </div>
                  <p className="mt-4 text-sm font-semibold text-ink">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
              <TrendingUp className="h-4 w-4" />
              Strong earning signal from audience + content fit
            </div>
          </article>
        </section>

        <section className="surface-panel rounded-[36px] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Preview</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink">See the connected flow</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
              <Users className="h-4 w-4" />
              {"Creator -> Brand -> Earnings"}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {landingPreviewCards.map((card) => (
              <article key={card.title} className="rounded-3xl border border-teal-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{card.label}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{card.title}</h3>
                <div className="mt-4 grid gap-2">
                  {card.bullets.map((item) => (
                    <div key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm font-medium text-ink">
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStartDemo}
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
            >
              {isLoading ? "Preparing demo..." : "Try Demo"}
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/creator"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
            >
              Upload Insights
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-3 text-sm font-semibold text-ink">
              <Flame className="h-4 w-4 text-teal-700" />
              Demo auto-loads creator, strategy, match, and earnings
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
