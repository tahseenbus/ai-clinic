"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatResponseBody, HealthProfile } from "@/types/chat";

export default function HeroChat({ clinicContext }: { clinicContext?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [healthProfile, setHealthProfile] = useState<HealthProfile | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function loadProfile() {
      const saved = localStorage.getItem("balsam_health_id");
      if (saved) {
        try {
          setHealthProfile(JSON.parse(saved));
        } catch {
          setHealthProfile(null);
        }
      } else {
        setHealthProfile(null);
      }
    }

    loadProfile();
    window.addEventListener("balsam_profile_updated", loadProfile);
    return () => window.removeEventListener("balsam_profile_updated", loadProfile);
  }, []);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: nextMessages,
          clinicContext,
          healthProfile: healthProfile || undefined,
        }),
      });

      const data = (await res.json()) as ChatResponseBody & {
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error ?? "فشل الاتصال بالخادم.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setError("فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="@container glass-ai rounded-xl p-md flex flex-col @md:flex-row gap-3 w-full transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/20 relative z-20">
        <div className="w-full @md:flex-[2] relative">
          <span className="material-symbols-outlined absolute start-3 top-1/2 -translate-y-1/2 text-primary text-[20px] pointer-events-none">
            auto_awesome
          </span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full ps-10 pe-4 py-4 bg-white/50 border border-slate-200 rounded-lg font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-0 disabled:opacity-60"
            placeholder="اقرب عيادة"
            type="text"
            disabled={isLoading}
          />
        </div>
        <button 
          type="submit"
          disabled={isLoading || !input.trim()}
          className="w-full @md:w-auto flex-shrink-0 bg-primary text-on-primary px-lg py-4 rounded-lg font-body-md font-medium transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{isLoading ? "جاري الاستشارة..." : "استشر الذكاء الاصطناعي"}</span>
          {!isLoading && <span className="material-symbols-outlined text-[18px] rtl:rotate-180">arrow_forward</span>}
        </button>
      </form>

      {healthProfile && healthProfile.name && (
        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200/40 py-1.5 px-4 rounded-full w-fit mx-auto shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-medium">البطاقة الصحية الرقمية متصلة: {healthProfile.name}</span>
        </div>
      )}

      {error && (
        <p className="mt-2 text-center text-sm text-error bg-error/10 py-1 px-3 rounded-full inline-block">
          {error}
        </p>
      )}

      {messages.length === 0 && (
        <div className="mt-md flex flex-wrap justify-center gap-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider me-2 self-center">
            إجراءات سريعة:
          </span>
          <button 
            type="button"
            onClick={() => void sendMessage("أقرب طوارئ")}
            disabled={isLoading}
            className="bg-slate-100 hover:bg-slate-200 text-on-surface-variant px-4 py-2 rounded-full font-label-md text-label-md transition-colors border border-slate-200 flex items-center justify-center min-h-[36px] disabled:opacity-50"
          >
            أقرب طوارئ
          </button>
          <button 
            type="button"
            onClick={() => void sendMessage("فحص أسنان")}
            disabled={isLoading}
            className="bg-slate-100 hover:bg-slate-200 text-on-surface-variant px-4 py-2 rounded-full font-label-md text-label-md transition-colors border border-slate-200 flex items-center justify-center min-h-[36px] disabled:opacity-50"
          >
            فحص أسنان
          </button>
          <button 
            type="button"
            onClick={() => void sendMessage("نتائج المختبر")}
            disabled={isLoading}
            className="bg-slate-100 hover:bg-slate-200 text-on-surface-variant px-4 py-2 rounded-full font-label-md text-label-md transition-colors border border-slate-200 flex items-center justify-center min-h-[36px] disabled:opacity-50"
          >
            نتائج المختبر
          </button>
        </div>
      )}

      {messages.length > 0 && (
        <div 
          ref={messagesContainerRef}
          className="mt-4 bg-white/80 backdrop-blur-md rounded-xl p-4 shadow-sm border border-slate-100 max-h-[300px] overflow-y-auto text-left relative z-10 flex flex-col gap-3"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    isUser
                      ? "rounded-ee-sm bg-primary text-on-primary"
                      : "rounded-es-sm border border-slate-200 bg-surface-container-low text-on-surface"
                  }`}
                >
                  <p className="whitespace-pre-wrap">
                    {message.content.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
                      const isBold = /^\*\*[^*]+\*\*$/.test(part);
                      if (!isBold) return <span key={i}>{part}</span>;
                      const text = part.slice(2, -2);
                      return (
                        <strong key={i} className="font-semibold">
                          {text}
                        </strong>
                      );
                    })}
                  </p>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-es-sm border border-slate-200 bg-surface-container-low px-4 py-3 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
