export const site = {
  name: "Royal Crest Autos",
  phoneDisplay: "+1 (484) 509-1375", // normal texting and call line
  phoneHref: "tel:+14845091375",
  smsNumber: "+14845091375",
  whatsappNumber: "12295825158", // digits only, no + sign
  whatsappDisplay: "+1 (229) 582-5158",
} as const;

/** Public web address, used inside WhatsApp messages. Set NEXT_PUBLIC_SITE_URL in .env.local and on Vercel. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

export const messageLink = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Opens the phone's messaging app with the text ready to send. */
export const smsLink = (text: string) =>
  `sms:${site.smsNumber}?&body=${encodeURIComponent(text)}`;