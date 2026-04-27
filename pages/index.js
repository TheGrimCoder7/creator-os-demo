import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

import { landingPreviewCards } from "@/data/mockData";
import { useAppState } from "@/components/system/AppStateProvider";

const quickSteps = [
  {
    title: "Upload insights",
    body: "Instagram data in. AI understanding starts."
  },
  {
    title: "Get your next move",
    body: "What to post, when to post, how to earn more."
  },
  {
    title: "Match with brands",
    body: "Briefs, creators, tasks, and analytics stay connected."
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
        <div className="absolute left-[10%] top-16 h-72 w-72 rounded-full bg-teal-100 blur-3xl" />
        <div className="absolute right-[10%] top-36 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <header className="glass-panel rounded-[30px] px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-float">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Creator OS</p>
                <p className="text-sm text-slate">Run your creator business with AI.</p>
              </div>
            </div>

            <nav className="flex flex-wrap gap-2">
              <Link
                href="/creator"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:bg-teal-50"
              >
                Creator
              </Link>
              <Link
                href="/brand-builder"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:bg-teal-50"
              >
                Brand
              </Link>
              <Link
                href="/workspace"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:bg-teal-50"
              >
                Workspace
              </Link>
            </nav>
          </div>
        </header>

        <section className="grid gap-10 pb-20 pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
              AI Growth Coach
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              Run your creator business with AI.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate">
              One system for creators and brands. Upload insights, get your next move, and turn matches into revenue.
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
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full bg-mist px-3 py-2 text-xs font-semibold text-ink">
                Upload insights
              </span>
              <span className="rounded-full bg-mist px-3 py-2 text-xs font-semibold text-ink">
                Get brand deals
              </span>
              <span className="rounded-full bg-mist px-3 py-2 text-xs font-semibold text-ink">
                Track rewards
              </span>
            </div>
          </div>

          <div className="surface-panel p-6 sm:p-7">
            <div className="grid gap-4">
              <div className="rounded-[28px] bg-ink p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Product preview</p>
                <p className="mt-3 font-display text-2xl font-semibold">One connected AI system</p>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  Creator intelligence drives strategy. Strategy drives matching. Matching drives execution and analytics.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {landingPreviewCards.map((card) => (
                  <article key={card.title} className="rounded-3xl border border-teal-100 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{card.label}</p>
                    <h2 className="mt-3 font-display text-xl font-semibold text-ink">{card.title}</h2>
                    <div className="mt-4 grid gap-2">
                      {card.bullets.map((item) => (
                        <div key={item} className="rounded-2xl bg-mist px-3 py-2 text-sm text-ink">
                          {item}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 pb-20 md:grid-cols-2">
          <article className="surface-panel p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Problem</p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Creators do not know what to post next.</div>
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Brands struggle to find the right creator fit.</div>
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Campaign work is spread across too many tools.</div>
            </div>
          </article>

          <article className="surface-panel p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Solution</p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">AI reads creator audience signals.</div>
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">AI matches campaigns to the best creator fit.</div>
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">AI shows tasks, progress, and results in one place.</div>
            </div>
          </article>
        </section>

        <section className="pb-20">
          <div className="surface-panel p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Product preview</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-ink">See the product in 60 seconds</h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-teal-100 bg-white p-5">
                <p className="text-sm font-semibold text-ink">Creator dashboard</p>
                <div className="mt-4 grid gap-3">
                  <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Age: 21-30 (39%)</div>
                  <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Best time: 10 PM</div>
                  <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Best match: MyProtein (92%)</div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[28px] border border-teal-100 bg-white p-5">
                  <p className="text-sm font-semibold text-ink">Brand builder</p>
                  <div className="mt-4 grid gap-2">
                    <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Goal: Product launch</div>
                    <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Audience: Wellness-focused women</div>
                  </div>
                </div>

                <div className="rounded-[28px] border border-teal-100 bg-white p-5">
                  <p className="text-sm font-semibold text-ink">AI assistant</p>
                  <div className="mt-4 rounded-2xl bg-ink px-4 py-3 text-sm text-white">
                    Post at 10 PM today. Your audience is most active then.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="pb-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ink">Three simple steps</h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {quickSteps.map((step, index) => (
              <article key={step.title} className="surface-panel p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="surface-panel rounded-[36px] p-8 text-center sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Ready to see it?</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink">Try the connected demo</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate">
            Creator data in. AI strategy out. Brand match live. Workspace ready.
          </p>
          <button
            type="button"
            onClick={handleStartDemo}
            disabled={isLoading}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
          >
            {isLoading ? "Preparing demo..." : "Start Demo"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>
    </div>
  );
}
