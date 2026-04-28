import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowRight } from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import CreatorProfileForm from "@/components/creator/CreatorProfileForm";
import StrategyResults from "@/components/creator/StrategyResults";
import LoadingPanel from "@/components/ui/LoadingPanel";
import { useAppState } from "@/components/system/AppStateProvider";
import { creatorFormOptions, demoCreatorProfile } from "@/data/mockData";
import { generateContentPlan, generateCreatorInsights } from "@/utils/aiEngine";

const initialProfile = {
  niche: "",
  followers: "",
  city: "",
  engagement: "",
  language: "English + Hindi",
  goal: "Get brand deals",
  analyticsSource: "",
  uploadName: ""
};

const hashString = (value) =>
  String(value || "")
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);

const inferNicheFromName = (name) => {
  const normalized = String(name || "").toLowerCase();

  if (normalized.includes("fit") || normalized.includes("gym")) {
    return "Fitness";
  }

  if (normalized.includes("skin") || normalized.includes("beauty")) {
    return "Beauty";
  }

  if (normalized.includes("tech") || normalized.includes("app")) {
    return "Tech";
  }

  if (normalized.includes("food") || normalized.includes("cook")) {
    return "Food";
  }

  return null;
};

const buildUploadedProfile = (draft) => {
  const seed = hashString(draft.uploadName || "creator-os");
  const inferredNiche =
    draft.niche ||
    inferNicheFromName(draft.uploadName) ||
    creatorFormOptions.niches[seed % creatorFormOptions.niches.length];
  const inferredCity = draft.city || creatorFormOptions.cities[seed % creatorFormOptions.cities.length];
  const inferredFollowers = draft.followers || String(42000 + (seed % 11) * 9000);
  const inferredEngagement = draft.engagement || (5.4 + (seed % 18) / 10).toFixed(1);

  return {
    ...draft,
    niche: inferredNiche,
    city: inferredCity,
    followers: inferredFollowers,
    engagement: inferredEngagement,
    language: draft.language || "English + Hindi",
    goal: draft.goal || "Get brand deals",
    analyticsSource: "upload"
  };
};

const normalizeProfile = (draft) => {
  if (draft.analyticsSource === "demo") {
    return {
      ...initialProfile,
      ...demoCreatorProfile
    };
  }

  if (draft.analyticsSource === "upload") {
    return buildUploadedProfile(draft);
  }

  return {
    ...initialProfile,
    ...draft,
    analyticsSource: "manual",
    language: draft.language || "English + Hindi",
    goal: draft.goal || "Get brand deals"
  };
};

const isCreatorDraftValid = (draft) => {
  if (draft.analyticsSource === "demo") {
    return true;
  }

  if (draft.analyticsSource === "upload") {
    return Boolean(draft.uploadName);
  }

  if (draft.analyticsSource === "manual") {
    return Boolean(draft.niche && draft.followers && draft.city && draft.engagement);
  }

  return false;
};

export default function CreatorDashboardPage() {
  const router = useRouter();
  const hasAutoStarted = useRef(false);
  const {
    creatorDraft,
    creatorSession,
    campaignSession,
    isHydrated,
    saveCreatorDraft,
    saveCreatorSession,
    startDemo
  } = useAppState();
  const [profile, setProfile] = useState(initialProfile);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (creatorDraft) {
      setProfile((current) => ({
        ...current,
        ...creatorDraft
      }));
      return;
    }

    if (creatorSession?.profile) {
      setProfile((current) => ({
        ...current,
        ...creatorSession.profile
      }));
    }
  }, [creatorDraft, creatorSession, isHydrated]);

  useEffect(() => {
    const shouldAutoStart = router.query.demo === "1";

    if (!isHydrated || !shouldAutoStart || hasAutoStarted.current) {
      return;
    }

    hasAutoStarted.current = true;
    setIsLoading(true);
    startDemo().finally(() => setIsLoading(false));
  }, [isHydrated, router.query.demo, startDemo]);

  const updateDraft = (nextDraft) => {
    setProfile(nextDraft);
    saveCreatorDraft(nextDraft);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    updateDraft({
      ...profile,
      [name]: value
    });
  };

  const handleChooseSource = (source) => {
    if (source === "demo") {
      updateDraft({
        ...initialProfile,
        ...demoCreatorProfile
      });
      return;
    }

    updateDraft({
      ...profile,
      analyticsSource: source,
      uploadName: source === "upload" ? profile.uploadName : "",
      niche: source === "manual" ? profile.niche : profile.niche,
      followers: source === "manual" ? profile.followers : profile.followers,
      city: source === "manual" ? profile.city : profile.city,
      engagement: source === "manual" ? profile.engagement : profile.engagement
    });
  };

  const handleUploadChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    updateDraft({
      ...profile,
      analyticsSource: "upload",
      uploadName: file.name
    });
  };

  const handleUseDemo = () => {
    updateDraft({
      ...initialProfile,
      ...demoCreatorProfile
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isCreatorDraftValid(profile)) {
      return;
    }

    setIsLoading(true);

    const normalizedProfile = normalizeProfile(profile);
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

  const currentStep = isLoading ? 2 : creatorSession ? 3 : 1;
  const hasDashboard = Boolean(creatorSession);

  return (
    <AppShell
      eyebrow={hasDashboard ? "Creator dashboard" : "Step 1 - Creator"}
      title={hasDashboard ? "Your next move is ready." : "Upload insights. Get next post."}
      subtitle={
        hasDashboard
          ? "Post today. Earn XP. Keep your streak. Unlock better deals."
          : "Step by step. Simple inputs. Clear audience data."
      }
      footerCta={
        hasDashboard ? null : (
          <Link
            href="/brand-builder"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
          >
            Continue to brand side
            <ArrowRight className="h-4 w-4" />
          </Link>
        )
      }
    >
      {hasDashboard ? (
        <StrategyResults creatorSession={creatorSession} campaignSession={campaignSession} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.84fr_1.16fr]">
          <CreatorProfileForm
            values={profile}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onChooseSource={handleChooseSource}
            onUseDemo={handleUseDemo}
            onUploadChange={handleUploadChange}
            isLoading={isLoading}
            isSubmitDisabled={!isCreatorDraftValid(profile)}
            currentStep={currentStep}
            contextNote="Step 1: add your page details."
          />

          {isLoading ? (
          <LoadingPanel
            title="Analyzing your audience..."
            steps={[
              "Reading age group and gender split",
              "Finding top cities and active time",
              "Picking your best content type"
            ]}
          />
          ) : (
            <div className="surface-panel flex h-full items-center justify-center p-6 sm:p-7">
              <div className="max-w-xl">
                <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                  Step by step
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
                  Start with your audience
                </h2>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                    Step 1: upload insights or enter details
                  </div>
                  <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                    Step 2: AI analyzes your audience
                  </div>
                  <div className="rounded-3xl border border-teal-100 bg-mist/80 p-4 text-sm text-ink">
                    Step 3: get your next post and best deal
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
