import type { Truck } from "@/types";
import { messageLink, site, siteUrl, smsLink } from "@/config/site";
import { formatMoney } from "@/lib/format";

/** "2024 Freightliner Cascadia (White), VIN ending 6012, listed at $90,000" */
function describe(t: Truck): string {
  let text = `${t.year} ${t.make} ${t.model.replace(/\s+sleeper$/i, "")}`;
  if (t.color) text += ` (${t.color})`;
  if (t.vin) text += `, VIN ending ${t.vin.slice(-4)}`;
  if (t.price) text += `, listed at ${formatMoney(t.price)}`;
  return text;
}

const truckUrl = (t: Truck) => (siteUrl ? ` ${siteUrl}/#truck=${t.slug}` : "");

const inquiryText = (t: Truck) =>
  `Hi ${site.name}, I am interested in the ${describe(t)}. Is it still available?${truckUrl(t)}`;

export const inquiryLink = (t: Truck) => messageLink(inquiryText(t));
export const smsInquiryLink = (t: Truck) => smsLink(inquiryText(t));