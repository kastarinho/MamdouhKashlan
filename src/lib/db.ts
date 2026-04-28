import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  AdminUser,
  BiographyContent,
  CollectionItem,
  Inquiry,
  TimelineEntry
} from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, value: T): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = path.join(DATA_DIR, `.${file}.tmp`);
  const final = path.join(DATA_DIR, file);
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf-8");
  await fs.rename(tmp, final);
}

// --------- Collection ---------
export async function getCollection(): Promise<CollectionItem[]> {
  return readJson<CollectionItem[]>("collection.json", []);
}

export async function saveCollection(items: CollectionItem[]) {
  await writeJson("collection.json", items);
}

export async function getCollectionItem(id: string): Promise<CollectionItem | null> {
  const items = await getCollection();
  return items.find((i) => i.id === id) ?? null;
}

export async function upsertCollectionItem(item: CollectionItem) {
  const items = await getCollection();
  const idx = items.findIndex((i) => i.id === item.id);
  if (idx >= 0) items[idx] = item;
  else items.unshift(item);
  await saveCollection(items);
  return item;
}

export async function deleteCollectionItem(id: string) {
  const items = await getCollection();
  await saveCollection(items.filter((i) => i.id !== id));
}

// --------- Biography ---------
export async function getBiography(): Promise<BiographyContent | null> {
  return readJson<BiographyContent | null>("biography.json", null);
}
export async function saveBiography(content: BiographyContent) {
  await writeJson("biography.json", content);
}

// --------- Timeline ---------
export async function getTimeline(): Promise<TimelineEntry[]> {
  return readJson<TimelineEntry[]>("timeline.json", []);
}
export async function saveTimeline(entries: TimelineEntry[]) {
  await writeJson("timeline.json", entries);
}

// --------- Inquiries ---------
export async function getInquiries(): Promise<Inquiry[]> {
  return readJson<Inquiry[]>("inquiries.json", []);
}
export async function addInquiry(inquiry: Inquiry) {
  const list = await getInquiries();
  list.unshift(inquiry);
  await writeJson("inquiries.json", list);
}
export async function markInquiryRead(id: string, read = true) {
  const list = await getInquiries();
  const next = list.map((i) => (i.id === id ? { ...i, read } : i));
  await writeJson("inquiries.json", next);
}
export async function deleteInquiry(id: string) {
  const list = await getInquiries();
  await writeJson(
    "inquiries.json",
    list.filter((i) => i.id !== id)
  );
}

// --------- Admin ---------
export async function getAdmin(): Promise<AdminUser | null> {
  return readJson<AdminUser | null>("admin.json", null);
}
export async function saveAdmin(user: AdminUser) {
  await writeJson("admin.json", user);
}
