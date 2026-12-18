// VIEWER CHALLENGE (Episode 4)
// Create a NoteWithAuthor type using an intersection (&):
// a Note whose author is REQUIRED, not optional.
// Then delete the @ts-expect-error line. `npm run typecheck` must pass.
import type { Note, Author } from "@/types/note";
import { seedNotes } from "../../utils/notes.ts";

// TODO: replace `Note` with an intersection
type NoteWithAuthor = Note;

const hasAuthor = (note: Note): note is NoteWithAuthor => note.author !== undefined;

const credits = (notes: NoteWithAuthor[]): string[] =>
  // @ts-expect-error  author might be undefined... until you fix NoteWithAuthor
  notes.map((note) => `${note.title}, by ${note.author.name}`);

console.log(credits(seedNotes.filter(hasAuthor)));
// expected: [ 'Learn JS, by Ada', 'Read the docs, by Linus', 'Master reduce, by Grace' ]
