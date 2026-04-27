import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import { ChevronRight, Play, RotateCcw, Sparkles } from "lucide-react";

import { navigationItems } from "@/data/navigation";
import { useAppState } from "@/components/system/AppStateProvider";

const flowSteps = [
  { href: "/creator", label: "Upload insights" },
  { href: "/brand-builder", label: "Match brand" },
  { href: "/workspace", label: "Track results" }
];

export default function AppShell({ eyebrow, title, subtitle, children, footerCta }) {
  const router = useRouter();
  const { creatorSession, campaignSession, workspaceSession, demoMode, clearMemory, startDemo } =
    useAppState();
  const [isStartingDemo, setIsStartingDemo] = useState(false);

  const memorySignals = [
    creatorSession ? `${creatorSession.profile.niche} creator` : null,
    campaignSession ? `${campaignSession.input.goal} brief` : null,
    workspaceSession ? `${workspaceSession.analytics?.[3]?.value || "0"} conversions` : null,
    creatorSession?.insights?.gamification
      ? `${creatorSession.insights.gamification.label} - ${creatorSession.insights.gamification.brandReadyPercent}% ready`
      : null
  ].filter(Boolean);

  const routePrompt =
    router.pathname === "/creator"
      ? "Upload insights or use the demo profile."
      : router.pathname === "/brand-builder"
        ? "Build the brief and review AI matches."
        : "Track delivery, clicks, and rewards.";

  const handleStartDemo = async () => {
    if (isStartingDemo) {
      return;
    }

    setIsStartingDemo(true);
    await startDemo();
    setIsStartingDemo(false);
    router.push("/creator");
  };

  return (
    <div className="min-h-screen bg-aurora">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-20 h-64 w-64 rounded-full bg-teal-200/25 blur-3xl animate-drift" />
        <div className="absolute right-[10%] top-36 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <header className="glass-panel sticky top-4 z-20 rounded-[30px] px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-float">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Creator OS</p>
                <p className="text-sm text-slate">AI growth coach for creators and brands</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <nav className="flex flex-wrap gap-2">
                {navigationItems.map((item) => {
                  const isActive = router.pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "bg-ink text-white shadow-float"
                          : "bg-white/80 text-slate hover:bg-teal-50 hover:text-ink"
                      }`}
                    >
                      <span className="sm:hidden">{item.shortLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleStartDemo}
                  disabled={isStartingDemo}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
                >
                  <Play className="h-4 w-4" />
                  {isStartingDemo ? "Preparing demo..." : demoMode ? "Reload demo" : "Try demo"}
                </button>

                <button
                  type="button"
                  onClick={clearMemory}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="animate-fade-in-up flex-1 py-8">
          <section className="mb-8 grid gap-6 lg:grid-cols-[1.16fr_0.84fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">{eyebrow}</p>
              <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">{title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate sm:text-lg">{subtitle}</p>

              {memorySignals.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {memorySignals.map((signal) => (
                    <span
                      key={signal}
                      className="rounded-full border border-teal-100 bg-white/85 px-3 py-2 text-xs font-semibold text-slate"
                    >
                      {signal}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="surface-panel grid gap-4 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
                  What next
                </span>
                <span className="text-sm font-medium text-slate">3 steps</span>
              </div>

              <div className="grid gap-3">
                {flowSteps.map((step, index) => {
                  const isActive = router.pathname === step.href;

                  return (
                    <div
                      key={step.href}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                        isActive ? "bg-ink text-white shadow-float" : "bg-mist"
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        {index + 1}. {step.label}
                      </span>
                      <ChevronRight className={`h-4 w-4 ${isActive ? "text-teal-200" : "text-teal-700"}`} />
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-teal-50/70 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">System memory</p>
                <p className="mt-2 text-sm leading-6 text-slate">{routePrompt}</p>
              </div>

              {creatorSession?.insights?.gamification ? (
                <div className="rounded-2xl bg-white px-4 py-4 ring-1 ring-teal-100">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Progress</p>
                      <p className="mt-2 text-sm font-semibold text-ink">
                        {creatorSession.insights.gamification.label}
                      </p>
                    </div>
                    <p className="text-right text-sm font-semibold text-teal-700">
                      {creatorSession.insights.gamification.brandReadyPercent}% Brand Ready
                    </p>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-mist">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-300"
                      style={{ width: `${creatorSession.insights.gamification.brandReadyPercent}%` }}
                    />
                  </div>
                </div>
              ) : null}

              {footerCta ? <div>{footerCta}</div> : null}
            </div>
          </section>

          {children}
        </main>
      </div>
    </div>
  );
}
