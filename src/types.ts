export interface Truck {
  id: string;
  slug: string;
  year: number;
  make: string;
  model: string;
  images: string[];
  price: number | null;
  miles: number | null;
  vin: string | null;
  color: string | null;
  engine: string | null;
  transmission: string | null;
  status: "available" | "reserved" | "sold";
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  /** Set on assistant replies that should offer a WhatsApp handoff */
  handoff?: boolean;
  /** The customer question that led to the handoff, used to pre-fill WhatsApp */
  ask?: string;
}