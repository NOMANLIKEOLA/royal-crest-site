"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ChatMessage } from "@/types";
import { messageLink, site } from "@/config/site";
import { EASE } from "@/lib/motion";
import { Button } from "./ui/Button";
import s from "./ChatWidget.module.css";

const GREETING: ChatMessage = {
  role: "assistant",
  content: "Hi! I’m the Royal Crest assistant. I can answer questions about our trucks. For anything else, I’ll connect you with the team on WhatsApp.",
};

const FALLBACK = "I can’t reach the assistant right now. Please tap “Chat with us” at the top of the page to reach the team by WhatsApp, text or call.";
const BUSY = "You’re sending messages quickly. Please wait a minute and try again.";
const HELLO = `Hi ${site.name}, I have a question about your trucks.`;

const handoffText = (ask?: string) =>
  ask ? `Hi ${site.name}, I was chatting with your website assistant. My question: "${ask.slice(0, 300)}"` : HELLO;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [pending, setPending] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, pending, open]);

  // Esc closes the chat
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setDraft("");
    setPending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m) => m !== GREETING).map(({ role, content }) => ({ role, content })),
        }),
      });
      if (res.status === 429) {
        setMessages((m) => [...m, { role: "assistant", content: BUSY }]);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { reply?: string; handoff?: boolean };
      if (!res.ok || !data.reply) throw new Error(`chat failed (${res.status})`);
      const reply = data.reply;
      setMessages((m) => [...m, { role: "assistant", content: reply, handoff: data.handoff === true, ask: text }]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [...m, { role: "assistant", content: FALLBACK }]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={s.root}>
      <AnimatePresence>
        {open && (
          <motion.section
            className={`${s.panel} ${s.tall}`}
            aria-label="Royal Crest assistant"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className={s.head}>
              <div className={s.headText}>
                <strong>Royal Crest assistant</strong>
                <span>Automated help, available any time</span>
              </div>
              <button type="button" className={s.iconBtn} onClick={() => setOpen(false)} aria-label="Close chat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className={s.log} ref={logRef} role="log" aria-live="polite">
              {messages.map((m, i) => (
                <Fragment key={i}>
                  <p className={`${s.msg} ${s[m.role]}`}>{m.content}</p>
                  {m.handoff && (
                    <a className={s.handoff} href={messageLink(handoffText(m.ask))} target="_blank" rel="noreferrer">
                      Continue on WhatsApp
                    </a>
                  )}
                </Fragment>
              ))}
              {pending && <p className={`${s.msg} ${s.assistant}`}>Typing…</p>}
            </div>

            <form className={s.form} onSubmit={submit}>
              <input
                className={s.input}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about our trucks"
                aria-label="Your message"
                maxLength={500}
              />
              <Button type="submit" disabled={pending}>Send</Button>
            </form>

            <div className={s.quick}>
              <span>Prefer a person? Tap “Chat with us” at the top of the page.</span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button className={s.launcher} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close assistant" : "Open assistant"}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
        Ask our assistant
      </button>
    </div>
  );
}