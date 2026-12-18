import type { Note, Tag, NoteSort } from "@/types/note";

export const seedNotes: Note[] = [
  { id: 1, title: "Learn JS", body: "JavaScript fundamentals, one small exercise a day.", tags: ["js", "react"], createdAt: "2026-11-12", author: { name: "Ada" } },
  { id: 2, title: "Ship Ep 2", body: "Record, edit and upload the modern JavaScript episode.", tags: ["video"], createdAt: "2026-11-20", pinned: true },
  { id: 3, title: "Read the docs", body: "The Next.js docs, chapter by chapter.", tags: ["nextjs"], createdAt: "2026-11-14", author: { name: "Linus" } },
  { id: 4, title: "Master reduce", body: "Count, group and total things with one method.", tags: ["js"], createdAt: "2026-11-25", author: { name: "Grace" } },
  { id: 5, title: "Async all the things", body: "Promises, await, and why order still matters.", tags: ["js", "async"], createdAt: "2026-11-26" },
  { id: 6, title: "Plan Ep 4", body: "Outline the TypeScript episode before filming.", tags: ["video", "typescript"], createdAt: "2026-11-27", pinned: true },
];

// ---- sort helpers: every one returns a NEW array
export const byTitle = (notes: Note[]): Note[] =>
  notes.toSorted((a, b) => a.title.localeCompare(b.title));

export const newestFirst = (notes: Note[]): Note[] =>
  notes.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));

export const pinnedFirst = (notes: Note[]): Note[] =>
  notes.toSorted((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false));

const sorters: Record<NoteSort, (notes: Note[]) => Note[]> = {
  title: byTitle,
  newest: newestFirst,
  pinned: (notes) => pinnedFirst(newestFirst(notes)),
};
export const sortNotes = (notes: Note[], by: NoteSort): Note[] => sorters[by](notes);

// ---- filter helpers
export const withTag = (notes: Note[], tag: Tag): Note[] =>
  notes.filter((note) => note.tags.includes(tag));

export const search = (notes: Note[], query: string): Note[] =>
  notes.filter((note) => note.title.toLowerCase().includes(query.toLowerCase()));

export const allTags = (notes: Note[]): Tag[] =>
  [...new Set(notes.flatMap((note) => note.tags))].toSorted();

// ---- type guard: turns any string (like ?tag=...) into a Tag, safely
const TAGS: Tag[] = ["js", "react", "nextjs", "video", "async", "typescript"];
export const isTag = (value: string): value is Tag => TAGS.some((t) => t === value);

// ---- fake API: pretends to be a slow server
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchNotes(): Promise<Note[]> {
  await wait(400);
  return structuredClone(seedNotes);
}

export async function fetchNote(id: number): Promise<Note> {
  await wait(200);
  const note = seedNotes.find((n) => n.id === id);
  if (!note) throw new Error(`Note ${id} not found`);
  return structuredClone(note);
}
