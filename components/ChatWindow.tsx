"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatResponseBody, HealthProfile } from "@/types/chat";

const WELCOME_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "مرحباً بك في مساعد العيادة الذكي. كيف يمكنني مساعدتك اليوم؟",
};

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [healthProfile, setHealthProfile] = useState<HealthProfile | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
          healthProfile: healthProfile || undefined,
        }),
      });

      const data = (await res.json()) as ChatResponseBody & {
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error ?? "فشل الاتصال بالخادم");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setError("تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  return (
    <div
      dir="rtl"
      className="flex h-dvh max-h-dvh w-full flex-col bg-slate-50"
    >
      <header className="border-b border-teal-100 bg-white px-4 py-4 shadow-sm">
        <div className="mx-auto max-w-lg flex justify-between items-center gap-4">
          <div>
            <h1 className="text-lg font-bold text-teal-800">
              مساعد العيادة الذكي
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              استفسارات العيادات والحجوزات والأدوية
            </p>
          </div>
          {healthProfile && healthProfile.name && (
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200/40 py-1 px-2.5 rounded-full shadow-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              <span className="font-semibold">البطاقة متصلة: {healthProfile.name.split(" ")[0]}</span>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col overflow-hidden px-3 py-4">
        <div
          ref={messagesContainerRef}
          className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain pb-2"
          aria-live="polite"
          aria-label="سجل المحادثة"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${isUser ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    isUser
                      ? "rounded-br-md bg-teal-600 text-white"
                      : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-end">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:300ms]" />
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="mb-2 text-center text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-2 flex items-end gap-2 border-t border-slate-200 pt-3"
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اكتب رسالتك هنا..."
            rows={1}
            disabled={isLoading}
            className="min-h-[44px] flex-1 resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200 disabled:opacity-60"
            aria-label="رسالة المحادثة"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            إرسال
          </button>
        </form>
      </main>
    </div>
  );
}
