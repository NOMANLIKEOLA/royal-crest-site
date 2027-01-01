"use client";

import { useEffect, useRef, useState } from "react";
import type { Truck } from "@/types";
import { site } from "@/config/site";
import { inquiryLink, smsInquiryLink } from "@/lib/messages";
import { truckTitle } from "@/lib/format";
import { Button } from "./ui/Button";
import s from "./InquiryMenu.module.css";

const icon = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const WhatsAppIcon = () => (
  <svg {...icon}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.6-1.6l.8-1-1-2z" /></svg>
);
const TextIcon = () => (
  <svg {...icon}><rect x="3" y="4" width="18" height="14" rx="3" /><path d="M8 21l3-3M8 10h8M8 13h5" /></svg>
);

function InquirySheet({ truck, onClose }: { truck: Truck; onClose: () => void }) {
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

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label="Make an inquiry"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // tap on the dark area
      }}
    >
      <div className={s.panel}>
        <div className={s.head}>
          <div>
            <strong>Make an inquiry</strong>
            <span>{truckTitle(truck)}</span>
          </div>
          <button type="button" className={s.close} onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className={s.options}>
          <a className={s.option} href={inquiryLink(truck)} target="_blank" rel="noreferrer" onClick={onClose}>
            <span className={s.optionIcon}><WhatsAppIcon /></span>
            <span className={s.optionText}>
              <strong>Chat on WhatsApp</strong>
              <span>{site.whatsappDisplay} · fastest reply</span>
            </span>
          </a>
          <a className={s.option} href={smsInquiryLink(truck)} onClick={onClose}>
            <span className={s.optionIcon}><TextIcon /></span>
            <span className={s.optionText}>
              <strong>Send a text message</strong>
              <span>{site.phoneDisplay}</span>
            </span>
          </a>
        </div>

        <p className={s.fine}>Your message is filled in for you. Just press send.</p>
      </div>
    </dialog>
  );
}

export function InquiryMenu({ truck }: { truck: Truck }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="pay" onClick={() => setOpen(true)}>Click to make inquiries</Button>
      {open && <InquirySheet truck={truck} onClose={() => setOpen(false)} />}
    </>
  );
}