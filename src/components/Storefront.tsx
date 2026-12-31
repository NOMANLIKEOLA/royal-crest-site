"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import type { Truck } from "@/types";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Inventory } from "./Inventory";
import { Steps } from "./Steps";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";

export function Storefront({ trucks }: { trucks: Truck[] }) {
  // A link like /#truck=2024-white scrolls straight to that truck
  useEffect(() => {
    const match = location.hash.match(/^#truck=(.+)$/);
    if (!match) return;
    const el = document.getElementById(`truck-${decodeURIComponent(match[1])}`);
    if (!el) return;
    const timer = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#inventory">Skip to the trucks</a>
      <Header />
      <main>
        <Hero trucks={trucks} />
        <Inventory trucks={trucks} />
        <Steps />
      </main>
      <Footer />
      <ChatWidget />
    </MotionConfig>
  );
}