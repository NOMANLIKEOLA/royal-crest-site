"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { messageLink, site, smsLink } from "@/config/site";
import { Button } from "./ui/Button";
import s from "./InquiryMenu.module.css";

const HELLO = `Hi ${site.name}, I have a question about your trucks.`;

const icon = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const WhatsAppIcon = () => (
  <svg {...icon}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.6-1.6l.8-1-1-2z" /></svg>
);
const TextIcon = () => (
  <svg {...icon}><rect x="3" y="4" width="18" height="14" rx="3" /><path d="M8 21l3-3M8 10h8M8 13h5" /></svg>
);
const CallIcon = () => (
  <svg {...icon}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
);

function ContactSheet({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Open as a modal and stop the page scrolling behind it
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Close shortly after a choice, once the link has been opened
  const afterChoice = () => {
    setTimeout(onClose, 150);
  };

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label="Contact the team"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // tap on the dark area
      }}
    >
      <div className={s.panel}>
        <div className={s.head}>
          <div>
            <strong>Chat with us</strong>
            <span>Choose how you’d like to reach the team</span>
          </div>
          <button type="button" className={s.close} onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className={s.options}>
          <a className={s.option} href={messageLink(HELLO)} target="_blank" rel="noreferrer" onClick={afterChoice}>
            <span className={s.optionIcon}><WhatsAppIcon /></span>
            <span className={s.optionText}>
              <strong>Chat on WhatsApp</strong>
              <span>{site.whatsappDisplay} · fastest reply</span>
            </span>
          </a>
          <a className={s.option} href={smsLink(HELLO)} onClick={afterChoice}>
            <span className={s.optionIcon}><TextIcon /></span>
            <span className={s.optionText}>
              <strong>Send a text message</strong>
              <span>{site.phoneDisplay}</span>
            </span>
          </a>
          <a className={s.option} href={site.phoneHref} onClick={afterChoice}>
            <span className={s.optionIcon}><CallIcon /></span>
            <span className={s.optionText}>
              <strong>Call us</strong>
              <span>{site.phoneDisplay}</span>
            </span>
          </a>
        </div>

        <p className={s.fine}>WhatsApp and text open with a message already written. Just press send.</p>
      </div>
    </dialog>
  );
}

export function ContactMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="pay" onClick={() => setOpen(true)} aria-haspopup="dialog">{children}</Button>
      {open && <ContactSheet onClose={() => setOpen(false)} />}
    </>
  );
}