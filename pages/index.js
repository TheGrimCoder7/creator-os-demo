import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import CreatorProfileForm from "@/components/creator/CreatorProfileForm";
import StrategyResults from "@/components/creator/StrategyResults";
import LoadingPanel from "@/components/ui/LoadingPanel";
import { useAppState } from "@/components/system/AppStateProvider";
import { generateContentPlan, generateCreatorInsights } from "@/utils/aiEngine";

const initialProfile = {
  niche: "Tech",
  followers: "128000",
  goal: "Land brand deals"
};

export default function CreatorDashboardPage() {
  const { creatorSession, campaignSession, isHydrated, saveCreatorSession } = useAppState();
  const [profile, setProfile] = useState(initialProfile);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isHydrated && creatorSession?.profile) {
      setProfile(creatorSession.profile);
    }
  }, [creatorSession, isHydrated]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const [insights, contentPlan] = await Promise.all([
      generateCreatorInsights(profile),
      generateContentPlan(profile)
    ]);

    saveCreatorSession({
      profile,
      insights,
      contentPlan,
      generatedAt: new Date().toISOString()
    });
    setIsLoading(false);
  };

  return (
    <AppShell
      eyebrow="Step 1 - Creator Strategy"
      title="Turn any creator profile into an AI-powered growth engine."
      subtitle="Creator OS now treats the creator profile as shared system intelligence. The AI reads the niche, follower base, and goal once, then reuses that context for campaign matching, workspace planning, and reporting."
      footerCta={
        <Link
          href="/brand-builder"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
        >
          Continue to brand builder
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <CreatorProfileForm
          values={profile}
          onChange={handleChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          contextNote={
            creatorSession
              ? "This profile is already stored in Creator OS memory and will influence creator matching on the brand side."
              : "Generate a profile to activate cross-page AI memory."
          }
        />

        {isLoading ? (
          <LoadingPanel
            title="Creator strategy engine is building the playbook"
            steps={[
              "AI analyzing your profile and audience signals",
              "Generating content plan and growth recommendations",
              "Preparing campaign-ready creator intelligence"
            ]}
          />
        ) : creatorSession ? (
          <StrategyResults creatorSession={creatorSession} campaignSession={campaignSession} />
        ) : (
          <div className="surface-panel flex h-full items-center justify-center p-6 sm:p-7">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                Ready for demo
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
                Generate the first creator intelligence profile
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate">
                This upgraded page now creates reusable influencer intelligence: audience insights, content
                performance, growth suggestions, and sponsor-readiness signals that flow into the rest of the app.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                  Audience insights
                </div>
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                  Content performance
                </div>
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                  Growth suggestions
                </div>
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                  Brand-fit signals
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
