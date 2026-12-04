// The shapes JM Notes is built from. Types only: nothing here exists at runtime.
export type Tag = "js" | "react" | "nextjs" | "video" | "async" | "typescript";

export type Author = { name: string };

export interface Note {
  id: number;
  title: string;
  tags: Tag[];
  createdAt: string; // "YYYY-MM-DD"
  pinned?: boolean;
  author?: Author;
}

export type NoteSort = "title" | "newest" | "pinned";
