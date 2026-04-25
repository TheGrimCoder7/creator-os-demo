import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "creator-os-memory-v1";

const AppStateContext = createContext(null);

const getInitialMessages = () => [
  {
    role: "assistant",
    title: "AI Co-pilot",
    body: "I can help with creator growth, campaign planning, matching, execution, and analytics."
  }
];

const initialState = {
  creatorSession: null,
  campaignSession: null,
  workspaceSession: null,
  copilotMessages: getInitialMessages(),
  isCopilotOpen: false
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
      saveCreatorSession: (creatorSession) =>
        setState((current) => ({
          ...current,
          creatorSession
        })),
      saveCampaignSession: (campaignSession, workspaceSession) =>
        setState((current) => ({
          ...current,
          campaignSession,
          workspaceSession: workspaceSession || current.workspaceSession
        })),
      saveWorkspaceSession: (workspaceSession) =>
        setState((current) => ({
          ...current,
          workspaceSession
        })),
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
