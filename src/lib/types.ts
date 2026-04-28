import type { Locale } from "@/lib/i18n";

export type LocalizedText = Record<Locale, string>;

export type CollectionCategory = "painting" | "object" | "manuscript" | "personal";
export type CollectionStatus = "available" | "reserved" | "sold";

export interface CollectionItem {
  id: string;
  title: LocalizedText;
  artist?: LocalizedText;
  year?: string;
  category: CollectionCategory;
  medium?: LocalizedText;
  dimensions?: string;
  provenance?: LocalizedText;
  description: LocalizedText;
  estimate?: { low: number; high?: number; currency: string };
  image: string;
  status: CollectionStatus;
  featured?: boolean;
  createdAt: string;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: LocalizedText;
  body: LocalizedText;
  highlight?: boolean;
}

export interface BiographySection {
  id: string;
  heading: LocalizedText;
  body: LocalizedText;
}

export interface BiographyContent {
  lead: LocalizedText;
  sections: BiographySection[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  type: "collector" | "gallery" | "buyer" | "press" | "family";
  whatsapp?: boolean;
  createdAt: string;
  read?: boolean;
}

export interface AdminUser {
  email: string;
  passwordHash: string;
  createdAt: string;
}
