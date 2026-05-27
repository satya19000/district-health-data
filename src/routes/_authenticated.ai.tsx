import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Send, Sparkles, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { askHealthAI } from "@/lib/ai.functions";

export const Route = createFileRoute("/_authenticated/ai")({
  component: AIPage,
});

const SUGGESTIONS = [
  "Show low ANC coverage PHCs and suggest interventions",
  "Draft a TB review report for this month",
  "Which mandals are highest-risk right now?",
  "Summarise immunization performance with action points",
];

interface Msg { role: "user" | "assistant"; content: string }

function AIPage() {
  const ask = useServerFn(askHealthAI);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm your public-health analytics co-pilot. Ask about coverage gaps, high-risk areas, or ask me to draft a review note." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setBusy(true);
    try {
      const res = await ask({ data: { messages: next } });
      setMessages(m => [...m, { role: "assistant", content: res.text }]);
    } catch (e: any) {
      setMessages(m => [...m, { role: "assistant", content: "Sorry — something went wrong." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="AI Co-pilot" title="Health Intelligence Assistant" subtitle="Ask in plain English. Get structured insights, action items and review notes." />

      <div className="grid gap-2 sm:grid-cols-2">
        {SUGGESTIONS.map(s => (
          <button key={s} onClick={() => send(s)} className="rounded-xl border bg-card p-3 text-left text-sm transition hover:border-primary/40 hover:bg-primary/5">
            <Sparkles className="mb-1 inline h-3.5 w-3.5 text-primary" /> {s}
          </button>
        ))}
      </div>

      <div className="flex flex-col rounded-2xl border bg-card shadow-[var(--shadow-soft)]">
        <div className="max-h-[55vh] min-h-[340px] flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
            </div>
          )}
        </div>
        <div className="border-t p-3">
          <div className="flex items-end gap-2">
            <Textarea
              value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ANC coverage, high-risk mandals, TB outcomes…"
              className="min-h-[44px] max-h-40 resize-none"
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            />
            <Button onClick={() => send()} disabled={busy || !input.trim()} size="icon" className="h-11 w-11 shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
