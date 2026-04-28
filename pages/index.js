import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

import { landingPreviewCards } from "@/data/mockData";
import { useAppState } from "@/components/system/AppStateProvider";

const quickSteps = [
  "Upload insights",
  "Get your next post",
  "Match with brands"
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
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-float">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Creator OS</p>
                <p className="text-sm text-slate">AI coach for creators</p>
              </div>
            </Link>

            <div className="flex flex-wrap gap-2">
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
              <button
                type="button"
                onClick={handleStartDemo}
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
              >
                {isLoading ? "Loading..." : "Try demo"}
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-10 pb-16 pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
              AI Growth Coach
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              Run your creator business with AI.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
              Upload insights. Get your next move. Grow and earn faster.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleStartDemo}
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
              >
                {isLoading ? "Preparing..." : "Try Demo"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-teal-100 transition hover:-translate-y-0.5 hover:bg-teal-50"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 grid gap-2 sm:grid-cols-3">
              {quickSteps.map((step, index) => (
                <div key={step} className="rounded-2xl bg-mist px-4 py-3 text-sm font-semibold text-ink">
                  {index + 1}. {step}
                </div>
              ))}
            </div>
          </div>

          <div className="surface-panel p-6 sm:p-7">
            <div className="grid gap-4">
              <div className="rounded-[28px] bg-ink p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">What AI does</p>
                <p className="mt-3 font-display text-2xl font-semibold">Tells creators what to post next</p>
                <div className="mt-4 grid gap-2">
                  <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Best time to post</div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Best brand fit</div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Next task to earn more</div>
                </div>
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

        <section id="how-it-works" className="pb-16">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ink">Three simple steps</h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="surface-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700">
                1
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink">Upload insights</h3>
              <div className="mt-4 grid gap-2">
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Instagram screenshot</div>
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Audience data</div>
              </div>
            </article>

            <article className="surface-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700">
                2
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink">Get next moves</h3>
              <div className="mt-4 grid gap-2">
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">What to post</div>
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">When to post</div>
              </div>
            </article>

            <article className="surface-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700">
                3
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink">Grow and earn</h3>
              <div className="mt-4 grid gap-2">
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Brand matches</div>
                <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Tasks and results</div>
              </div>
            </article>
          </div>
        </section>

        <section className="surface-panel rounded-[36px] p-8 text-center sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">Start here</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink">See the full flow</h2>
          <div className="mx-auto mt-5 grid max-w-2xl gap-2 sm:grid-cols-3">
            <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Creator</div>
            <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Brand</div>
            <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">Workspace</div>
          </div>
          <button
            type="button"
            onClick={handleStartDemo}
            disabled={isLoading}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:opacity-70"
          >
            {isLoading ? "Preparing..." : "Start Demo"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>
    </div>
  );
}
