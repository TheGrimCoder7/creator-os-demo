import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowRight } from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import CreatorProfileForm from "@/components/creator/CreatorProfileForm";
import StrategyResults from "@/components/creator/StrategyResults";
import LoadingPanel from "@/components/ui/LoadingPanel";
import { useAppState } from "@/components/system/AppStateProvider";
import { demoCreatorProfile } from "@/data/mockData";
import { generateContentPlan, generateCreatorInsights } from "@/utils/aiEngine";

const initialProfile = {
  niche: "Fitness",
  followers: "86000",
  city: "Indore",
  language: "Hinglish",
  goal: "Get brand deals",
  analyticsSource: "sample",
  uploadName: ""
};

export default function CreatorDashboardPage() {
  const router = useRouter();
  const hasAutoStarted = useRef(false);
  const { creatorSession, campaignSession, isHydrated, saveCreatorSession, startDemo } = useAppState();
  const [profile, setProfile] = useState(initialProfile);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isHydrated && creatorSession?.profile) {
      setProfile((current) => ({
        ...current,
        ...creatorSession.profile,
        uploadName: creatorSession.profile.uploadName || ""
      }));
    }
  }, [creatorSession, isHydrated]);

  useEffect(() => {
    const shouldAutoStart = router.query.demo === "1";

    if (!isHydrated || !shouldAutoStart || hasAutoStarted.current) {
      return;
    }

    hasAutoStarted.current = true;
    setIsLoading(true);
    startDemo().finally(() => setIsLoading(false));
  }, [isHydrated, router.query.demo, startDemo]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  const handleChooseSource = (source) => {
    if (source === "demo") {
      setProfile((current) => ({
        ...current,
        ...demoCreatorProfile,
        analyticsSource: "demo"
      }));
      return;
    }

    if (source === "sample") {
      setProfile((current) => ({
        ...current,
        analyticsSource: "sample",
        niche: current.niche || "Fitness",
        city: current.city || "Indore",
        language: current.language || "Hinglish"
      }));
      return;
    }

    setProfile((current) => ({
      ...current,
      analyticsSource: "upload"
    }));
  };

  const handleUseDemo = () => {
    setProfile({
      ...initialProfile,
      ...demoCreatorProfile,
      analyticsSource: "demo"
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const normalizedProfile = {
      ...profile,
      analyticsSource: profile.analyticsSource || "sample"
    };

    const [insights, contentPlan] = await Promise.all([
      generateCreatorInsights(normalizedProfile),
      generateContentPlan(normalizedProfile)
    ]);

    saveCreatorSession({
      profile: normalizedProfile,
      insights,
      contentPlan,
      generatedAt: new Date().toISOString()
    });
    setIsLoading(false);
  };

  return (
    <AppShell
      eyebrow="Step 1 - Creator"
      title="Upload insights. Get next post."
      subtitle="AI reads your audience and shows what to do next."
      footerCta={
        <Link
          href="/brand-builder"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
        >
          Continue to brand side
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <CreatorProfileForm
          values={profile}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onChooseSource={handleChooseSource}
          onUseDemo={handleUseDemo}
          isLoading={isLoading}
          contextNote={
            creatorSession
              ? "Saved. Brand and workspace will use this."
              : "Start with Instagram insights."
          }
        />

        {isLoading ? (
          <LoadingPanel
            title="Analyzing your audience..."
            steps={[
              "Reading age, cities, active hours, and content behavior",
              "Building your posting plan",
              "Ranking brand fits"
            ]}
          />
        ) : creatorSession ? (
          <StrategyResults creatorSession={creatorSession} campaignSession={campaignSession} />
        ) : (
          <div className="surface-panel flex h-full items-center justify-center p-6 sm:p-7">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                Simple flow
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
                One upload. Clear next steps.
              </h2>
              <div className="mt-6 grid gap-3">
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">1. AI reads your audience</div>
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">2. AI picks your next post</div>
                <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">3. AI unlocks brand fits</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
