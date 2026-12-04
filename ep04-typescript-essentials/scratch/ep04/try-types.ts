// Test drive: the typed helpers, run straight from TypeScript by Node
import { seedNotes, sortNotes, withTag, allTags, isTag, fetchNote } from "../../utils/notes.ts";
import type { Note, NoteSort } from "@/types/note";

const titles = (list: Note[]): string => list.map((n) => n.title).join(" | ");

const orders: NoteSort[] = ["title", "newest", "pinned"];
for (const by of orders) console.log(`sort ${by}:`.padEnd(14), titles(sortNotes(seedNotes, by)));

console.log("tag 'js':".padEnd(14), titles(withTag(seedNotes, "js")));
console.log("all tags:".padEnd(14), allTags(seedNotes).join(", "));

for (const input of ["video", "reakt", "typescript"]) {
  console.log(`isTag("${input}")`.padEnd(20), isTag(input));
}

const note: Note = await fetchNote(6);
console.log("fetchNote(6):".padEnd(14), note.title, note.tags);
