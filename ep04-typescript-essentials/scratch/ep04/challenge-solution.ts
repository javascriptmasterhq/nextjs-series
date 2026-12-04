// ONE POSSIBLE ANSWER to the Episode 4 challenge (no peeking!)
import type { Note, Author } from "@/types/note";
import { seedNotes } from "../../utils/notes.ts";

type NoteWithAuthor = Note & { author: Author }; // author is now required

const hasAuthor = (note: Note): note is NoteWithAuthor => note.author !== undefined;

const credits = (notes: NoteWithAuthor[]): string[] =>
  notes.map((note) => `${note.title}, by ${note.author.name}`);

console.log(credits(seedNotes.filter(hasAuthor)));
