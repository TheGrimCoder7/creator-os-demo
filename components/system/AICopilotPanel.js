import { useState } from "react";
import { Bot, MessageSquare, Send, Sparkles, X } from "lucide-react";

import { copilotPrompts } from "@/data/mockData";
import { answerCopilotQuery } from "@/utils/aiEngine";
import { useAppState } from "@/components/system/AppStateProvider";

export default function AICopilotPanel() {
  const {
    creatorSession,
    campaignSession,
    workspaceSession,
    copilotMessages,
    isCopilotOpen,
    addCopilotMessage,
    setCopilotOpen
  } = useAppState();
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const quickContext = creatorSession?.profile?.niche
    ? `${creatorSession.profile.niche} creator loaded`
    : campaignSession?.input?.category
      ? `${campaignSession.input.category} campaign loaded`
      : "Ask about growth, brands, or campaigns";

  const askQuestion = async (nextQuery) => {
    const finalQuery = String(nextQuery || query).trim();

    if (!finalQuery || isLoading) {
      return;
    }

    addCopilotMessage({
      role: "user",
      title: "You",
      body: finalQuery
    });
    setQuery("");
    setIsLoading(true);

    const response = await answerCopilotQuery(finalQuery, {
      creatorSession,
      campaignSession,
      workspaceSession
    });

    addCopilotMessage({
      role: "assistant",
      title: response.title,
      body: response.body
    });
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3">
      {isCopilotOpen ? (
        <div className="glass-panel teal-ring w-[360px] max-w-full rounded-[28px] p-4 shadow-float">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink">AI Co-pilot</p>
                <p className="text-sm text-slate">{quickContext}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCopilotOpen(false)}
              className="rounded-full bg-white p-2 text-slate transition hover:bg-teal-50 hover:text-ink"
              aria-label="Close AI copilot"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[320px] space-y-3 overflow-y-auto pr-1">
            {copilotMessages.map((message, index) => (
              <article
                key={`${message.role}-${index}`}
                className={`rounded-3xl p-4 ${
                  message.role === "assistant" ? "bg-mist" : "bg-ink text-white"
                }`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                    message.role === "assistant" ? "text-teal-700" : "text-teal-200"
                  }`}
                >
                  {message.title}
                </p>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    message.role === "assistant" ? "text-slate" : "text-white/85"
                  }`}
                >
                  {message.body}
                </p>
              </article>
            ))}

            {isLoading ? (
              <div className="rounded-3xl bg-mist p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  AI Co-pilot
                </p>
                <p className="mt-2 text-sm text-slate">Thinking through your best next move...</p>
              </div>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {copilotPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => askQuestion(prompt)}
                className="rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="mt-4 flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              askQuestion();
            }}
          >
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask AI anything"
              className="w-full rounded-2xl border border-teal-100 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate focus:border-teal-400"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setCopilotOpen(!isCopilotOpen)}
        className="inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-float transition hover:-translate-y-0.5 hover:bg-teal-800"
      >
        {isCopilotOpen ? <MessageSquare className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        Ask AI
      </button>
    </div>
  );
}
