import Link from "next/link";
import { useRouter } from "next/router";
import { ChevronRight, Sparkles } from "lucide-react";

import { navigationItems } from "@/data/navigation";
import { useAppState } from "@/components/system/AppStateProvider";

const flowSteps = [
  { href: "/", label: "Creator profile enters the system" },
  { href: "/brand-builder", label: "Brand launches a campaign brief" },
  { href: "/workspace", label: "AI match moves into execution" }
];

export default function AppShell({ eyebrow, title, subtitle, children, footerCta }) {
  const router = useRouter();
  const { creatorSession, campaignSession, workspaceSession } = useAppState();

  const memorySignals = [
    creatorSession
      ? `Creator context: ${creatorSession.profile.niche} · ${Number(
          creatorSession.profile.followers || 0
        ).toLocaleString()} followers`
      : null,
    campaignSession
      ? `Campaign context: ${campaignSession.input.goal} · ${campaignSession.input.targetAudience}`
      : null,
    workspaceSession
      ? `Workspace live: ${workspaceSession.analytics?.[3]?.value || "0"} conversions tracked`
      : null
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-aurora">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-20 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl animate-drift" />
        <div className="absolute right-[10%] top-36 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <header className="glass-panel teal-ring sticky top-4 z-20 rounded-[28px] px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-float">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Creator OS</p>
                <p className="text-sm text-slate">Investor demo mode - AI simulated</p>
              </div>
            </div>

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
                        : "bg-white/70 text-slate hover:bg-teal-50 hover:text-ink"
                    }`}
                  >
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>

        <main className="animate-fade-in-up flex-1 py-8">
          <section className="mb-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">{eyebrow}</p>
              <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">{title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate sm:text-lg">{subtitle}</p>

              {memorySignals.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {memorySignals.map((signal) => (
                    <span
                      key={signal}
                      className="rounded-full border border-teal-100 bg-white/80 px-3 py-2 text-xs font-semibold text-slate"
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
                  Connected system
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
                <p className="mt-2 text-sm leading-6 text-slate">
                  {creatorSession || campaignSession || workspaceSession
                    ? "Creator OS is carrying live context across pages so strategy, matching, execution, and reporting stay connected."
                    : "Generate a creator strategy or campaign brief to activate shared AI memory across the product."}
                </p>
              </div>

              {footerCta ? <div>{footerCta}</div> : null}
            </div>
          </section>

          {children}
        </main>
      </div>
    </div>
  );
}
