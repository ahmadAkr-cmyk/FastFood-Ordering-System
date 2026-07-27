import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useUiStore } from "@/store/uiStore";
import { aiService, type ChatReply } from "@/services/aiService";
import { money } from "@/lib/format";

type Msg = { role: "user" | "bot"; text: string; items?: ChatReply["items"] };

export function ChatWidget() {
  const open = useUiStore((s) => s.chatOpen);
  const setChat = useUiStore((s) => s.setChat);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm Crucheeze AI. Ask me about any dish, deal, or availability." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

  const send = async () => {
    const q = input.trim(); if (!q) return;
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput(""); setLoading(true);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    
    try {
      const r = await aiService.chat(q, [], controller.signal);
      setMsgs((m) => [...m, { role: "bot", text: r.text, items: r.items }]);
    } catch (err) {
      setMsgs((m) => [...m, { role: "bot", text: "Something went wrong, please try again." }]);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setChat(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full btn-primary grid place-items-center animate-primary-pulse"
        aria-label="Open chat"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-40 w-[92vw] sm:w-96 card-surface flex flex-col overflow-hidden primary-glow"
            style={{ maxHeight: "70vh" }}
          >
            <div className="p-4 border-b border-border">
              <p className="text-display font-bold">Crucheeze AI</p>
              <p className="text-xs text-muted-foreground">Ask me about the menu.</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${m.role === "user" ? "btn-primary" : "bg-surface-2"}`}>
                    <p>{m.text}</p>
                    {m.items && (
                      <div className="mt-2 space-y-1">
                        {m.items.map((it) => (
                          <Link key={it.id} to="/menu/$itemId" params={{ itemId: it.id }} onClick={() => setChat(false)} className="block bg-background/50 border border-border rounded-md p-2 hover:border-brand/50">
                            <p className="text-xs font-semibold">{it.name}</p>
                            <p className="text-mono text-xs text-brand">{money(it.price)}</p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && <p className="text-xs text-muted-foreground">Crucheeze is thinking…</p>}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-3 border-t border-border flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask anything…" className="flex-1 bg-surface-2 border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-brand" />
              <button onClick={send} className="btn-primary w-10 h-10 rounded-md grid place-items-center"><Send className="w-4 h-4" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
