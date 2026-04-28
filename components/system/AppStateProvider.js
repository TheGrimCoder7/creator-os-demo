import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { demoCampaignInput, demoCreatorProfile } from "@/data/mockData";
import {
  generateAnalytics,
  generateCampaignStrategy,
  generateContentPlan,
  generateCreatorInsights,
  getGamificationSnapshot,
  matchCreatorsToCampaign
} from "@/utils/aiEngine";

const STORAGE_KEY = "creator-os-memory-v2";

const AppStateContext = createContext(null);

const getInitialMessages = () => [
  {
    role: "assistant",
    title: "AI Co-pilot",
    body: "I can help with creator growth, campaign planning, matching, execution, and analytics."
  }
];

const initialState = {
  creatorDraft: null,
  creatorSession: null,
  campaignDraft: null,
  campaignSession: null,
  workspaceSession: null,
  copilotMessages: getInitialMessages(),
  isCopilotOpen: false,
  demoMode: false
};

export function AppStateProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const savedState = window.localStorage.getItem(STORAGE_KEY);

    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);

        setState({
          ...initialState,
          ...parsed,
          copilotMessages:
            parsed.copilotMessages && parsed.copilotMessages.length
              ? parsed.copilotMessages
              : getInitialMessages(),
          isCopilotOpen: false
        });
      } catch (error) {
        setState(initialState);
      }
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") {
      return;
    }

    const payload = {
      ...state,
      isCopilotOpen: false
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [state, isHydrated]);

  const value = useMemo(
    () => ({
      ...state,
      isHydrated,
      saveCreatorDraft: (creatorDraft) =>
        setState((current) => ({
          ...current,
          creatorDraft
        })),
      saveCreatorSession: (creatorSession) =>
        setState((current) => ({
          ...current,
          creatorDraft: creatorSession.profile,
          creatorSession,
          campaignSession: null,
          workspaceSession: null,
          demoMode: false
        })),
      saveCampaignDraft: (campaignDraft) =>
        setState((current) => ({
          ...current,
          campaignDraft
        })),
      saveCampaignSession: (campaignSession, workspaceSession) =>
        setState((current) => ({
          ...current,
          campaignDraft: campaignSession.input,
          campaignSession,
          workspaceSession: workspaceSession || current.workspaceSession
        })),
      saveWorkspaceSession: (workspaceSession) =>
        setState((current) => ({
          ...current,
          workspaceSession
        })),
      toggleCreatorTask: (taskId) =>
        setState((current) => {
          if (!current.creatorSession?.insights?.growthTasks?.length) {
            return current;
          }

          const nextTasks = current.creatorSession.insights.growthTasks.map((task) =>
            task.id === taskId ? { ...task, done: !task.done } : task
          );
          const xpDelta = nextTasks.reduce((sum, task, index) => {
            const previousTask = current.creatorSession.insights.growthTasks[index];
            const rewardXp = task.rewardXp ?? task.xp;

            if (task.done && !previousTask.done) {
              return sum + rewardXp;
            }

            if (!task.done && previousTask.done) {
              return sum - rewardXp;
            }

            return sum;
          }, 0);
          const previousGamification = current.creatorSession.insights.gamification;
          const nextBrandReadyPercent = previousGamification.brandReadyPercent + (xpDelta > 0 ? 2 : xpDelta < 0 ? -2 : 0);
          const nextGamification = {
            ...previousGamification,
            ...getGamificationSnapshot(
              previousGamification.xp + xpDelta,
              nextBrandReadyPercent,
              previousGamification.streakDays + (xpDelta > 0 ? 1 : 0)
            )
          };

          return {
            ...current,
            creatorSession: {
              ...current.creatorSession,
              insights: {
                ...current.creatorSession.insights,
                growthTasks: nextTasks,
                gamification: nextGamification
              }
            }
          };
        }),
      toggleWorkspaceChecklist: (label) =>
        setState((current) => {
          if (!current.workspaceSession?.deliverablesChecklist?.length) {
            return current;
          }

          const nextChecklist = current.workspaceSession.deliverablesChecklist.map((item) =>
            item.label === label ? { ...item, done: !item.done } : item
          );
          const doneCount = nextChecklist.filter((item) => item.done).length;
          const allDone = doneCount === nextChecklist.length;

          return {
            ...current,
            workspaceSession: {
              ...current.workspaceSession,
              status: allDone ? "Completed" : "Active",
              deliverablesChecklist: nextChecklist,
              rewards: {
                ...current.workspaceSession.rewards,
                xpEarned: 85 + doneCount * 10
              }
            }
          };
        }),
      addCopilotMessage: (message) =>
        setState((current) => ({
          ...current,
          copilotMessages: [...current.copilotMessages, message].slice(-12)
        })),
      setCopilotOpen: (isCopilotOpen) =>
        setState((current) => ({
          ...current,
          isCopilotOpen
        })),
      startDemo: async () => {
        const insights = await generateCreatorInsights(demoCreatorProfile);
        const contentPlan = await generateContentPlan(demoCreatorProfile);
        const creatorSession = {
          profile: demoCreatorProfile,
          insights,
          contentPlan,
          generatedAt: new Date().toISOString()
        };
        const matchedCreators = await matchCreatorsToCampaign(demoCampaignInput, {
          creatorSession,
          discoveryFilters: {
            niche: demoCampaignInput.category,
            minEngagement: "5.5",
            minConversion: "70"
          }
        });
        const strategy = await generateCampaignStrategy(demoCampaignInput, {
          creatorSession,
          matchedCreators
        });
        const workspaceSession = await generateAnalytics(
          {
            input: demoCampaignInput,
            strategy,
            matchedCreators
          },
          { creatorSession }
        );
        const campaignSession = {
          input: demoCampaignInput,
          discoveryFilters: {
            niche: demoCampaignInput.category,
            minEngagement: "5.5",
            minConversion: "70"
          },
          matchedCreators,
          fullMatchPool: matchedCreators,
          strategy,
          analytics: workspaceSession,
          generatedAt: new Date().toISOString()
        };

        setState((current) => ({
          ...current,
          creatorDraft: demoCreatorProfile,
          creatorSession,
          campaignDraft: demoCampaignInput,
          campaignSession,
          workspaceSession,
          demoMode: true,
          copilotMessages: [
            getInitialMessages()[0],
            {
              role: "assistant",
              title: "Demo ready",
              body: "Riya's creator profile, brand brief, and workspace are now connected."
            }
          ]
        }));

        return {
          creatorSession,
          campaignSession,
          workspaceSession
        };
      },
      clearMemory: () =>
        setState({
          ...initialState,
          copilotMessages: getInitialMessages()
        })
    }),
    [state, isHydrated]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider.");
  }

  return context;
}
