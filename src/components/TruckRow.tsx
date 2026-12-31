"use client";

import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import type { Truck } from "@/types";
import { site } from "@/config/site";
import { inquiryLink } from "@/lib/messages";
import { formatMiles, formatMoney, truckTitle } from "@/lib/format";
import { EASE } from "@/lib/motion";
import { PAINT_NAMES } from "@/tokens/tokens";
import { PhotoGrid } from "./PhotoGrid";
import { TruckArt } from "./TruckArt";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import s from "./TruckRow.module.css";

const onRequest = (v: string | null) => v ?? "On request";

export function TruckRow({ truck }: { truck: Truck }) {
  const title = truckTitle(truck);
  const available = truck.status === "available";

  const trackPointer = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.article
      id={`truck-${truck.slug}`}
      className={s.row}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      onPointerMove={trackPointer}
      aria-label={title}
    >
      <PhotoGrid
        images={truck.images}
        alt={title}
        fallback={<TruckArt paint={PAINT_NAMES[truck.year % PAINT_NAMES.length]} label={`Illustration of a ${title}`} />}
      />

      <div className={s.info}>
        <div className={s.badges}>
          <Badge>{truck.year}</Badge>
          <Badge tone="brown">{available ? "Available" : "Reserved"}</Badge>
        </div>

        <h3 className={s.title}>
          {truck.make}
          <span className={s.model}>{truck.model}</span>
        </h3>

        <dl className={s.specs}>
          <div className={s.spec}><dt>Mileage</dt><dd>{formatMiles(truck.miles)}</dd></div>
          <div className={s.spec}><dt>Engine</dt><dd>{onRequest(truck.engine)}</dd></div>
          <div className={s.spec}><dt>Color</dt><dd>{onRequest(truck.color)}</dd></div>
          <div className={s.spec}><dt>Transmission</dt><dd>{onRequest(truck.transmission)}</dd></div>
          <div className={s.spec}><dt>VIN</dt><dd>{onRequest(truck.vin)}</dd></div>
        </dl>

        <div className={s.price}>
          <span className={s.amount}>{truck.price ? formatMoney(truck.price) : "Ask for price"}</span>
          <span className={s.note}>{truck.price ? "listed price" : "message the team"}</span>
        </div>

        <div className={s.actions}>
          <Button variant="pay" href={inquiryLink(truck)}>Inquire on WhatsApp</Button>
          <Button variant="ghost" href={site.phoneHref}>Call</Button>
        </div>
      </div>
    </motion.article>
  );
}