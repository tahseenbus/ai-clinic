"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatResponseBody, HealthProfile } from "@/types/chat";

export interface AIClinic {
  id: string;
  name: string;
  specialty: string;
  location: string;
  working_hours: string;
  pricing_info?: string;
}

interface ClinicAIModalProps {
  clinic: AIClinic;
  onClose: () => void;
}

export default function ClinicAIModal({ clinic, onClose }: ClinicAIModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [healthProfile, setHealthProfile] = useState<HealthProfile | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  // Send an initial hidden context message when modal opens
  useEffect(() => {
    function loadProfile() {
      const saved = localStorage.getItem("balsam_health_id");
      if (saved) {
        try {
          return JSON.parse(saved) as HealthProfile;
        } catch {
          return null;
        }
      }
      return null;
    }

    const hp = loadProfile();
    setHealthProfile(hp);

    if (initialized) return;
    setInitialized(true);

    const context: ChatMessage = {
      role: "user",
      content: `أنا مهتم بالاستفسار عن: ${clinic.name}، وهي عيادة متخصصة في ${clinic.specialty}، تقع في ${clinic.location}. ساعات العمل: ${clinic.working_hours}. ${clinic.pricing_info ? `معلومات الأسعار: ${clinic.pricing_info}.` : ""} هل يمكنك مساعدتي والإجابة على استفساراتي حول هذه العيادة؟`,
    };

    setIsLoading(true);
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        messages: [context],
        healthProfile: hp || undefined,
      }),
    })
      .then((r) => r.json())
      .then((data: ChatResponseBody) => {
        setMessages([{ role: "assistant", content: data.reply }]);
      })
      .catch(() => {
        setMessages([
          {
            role: "assistant",
            content: `مرحباً! أنا هنا للمساعدة في الاستفسارات حول ${clinic.name}. كيف يمكنني خدمتك؟`,
          },
        ]);
      })
      .finally(() => setIsLoading(false));
  }, [clinic, initialized]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: next,
          healthProfile: healthProfile || undefined,
        }),
      });
      const data = (await res.json()) as ChatResponseBody & { error?: string };
      if (!res.ok) throw new Error(data.error ?? "فشل الاتصال");
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      dir="rtl"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden max-h-[85vh]">
        {/* Header */}
        <div className="bg-gradient-to-l from-purple-600 to-purple-700 p-4 flex items-start justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <span
                className="material-symbols-outlined text-white text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-white font-bold text-sm leading-tight">ذكاء {clinic.name} الاصطناعي</h2>
                {healthProfile && healthProfile.name && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                )}
              </div>
              <p className="text-white/70 text-xs mt-0.5">
                {clinic.specialty} • {clinic.location}
                {healthProfile && healthProfile.name && " • البطاقة متصلة"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Messages */}
        <div 
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50"
        >
          {messages.map((msg, i) => {
            const isUser = msg.role === "user";
            return (
              <div key={i} className={`flex ${isUser ? "justify-start" : "justify-end"}`}>
                {!isUser && (
                  <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 ms-2 mt-1">
                    <span className="material-symbols-outlined text-purple-600 text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      auto_awesome
                    </span>
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    isUser
                      ? "rounded-es-sm bg-primary text-on-primary"
                      : "rounded-ee-sm bg-white border border-slate-200 text-on-surface"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            );
          })}

          {isLoading && messages.length === 0 && (
            <div className="flex justify-end">
              <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 ms-2 mt-1">
                <span className="material-symbols-outlined text-purple-600 text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-ee-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:300ms]" />
              </div>
            </div>
          )}

          {isLoading && messages.length > 0 && (
            <div className="flex justify-end">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-ee-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:300ms]" />
              </div>
            </div>
          )}

        </div>

        {/* Error */}
        {error && (
          <p className="text-xs text-error bg-error/10 px-4 py-2 flex-shrink-0">{error}</p>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-slate-100 flex gap-2 flex-shrink-0 bg-white"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className="flex-1 border border-outline/40 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-200 disabled:opacity-60 bg-slate-50"
            placeholder={`اسأل عن ${clinic.name}...`}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px] rotate-180">send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
