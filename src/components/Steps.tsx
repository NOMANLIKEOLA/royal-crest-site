"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { EASE } from "@/lib/motion";
import s from "./Steps.module.css";

const STEPS = [
  { title: "Choose your truck", body: "Browse the photos and details for every model year, then pick the one that fits your business." },
  { title: "Message the team", body: "Ask your questions on WhatsApp, by text or by phone. Every truck has an inquiry button that starts the message for you." },
  { title: "Confirm the details", body: "The team answers your questions and confirms availability and the next steps with you directly." },
];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="how" className={s.section} aria-labelledby="how-title">
      <div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2 id="how-title" className="section-title">Three simple steps.<br />Start with one message.</h2>

        <div ref={ref} className={s.timeline}>
          <span className={s.track} aria-hidden />
          <motion.span className={s.line} style={{ scaleY: reduce ? 1 : scaleY }} aria-hidden />
          <ol className={s.items}>
            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                className={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className={s.num} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}