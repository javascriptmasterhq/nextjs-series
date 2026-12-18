import type { Note } from "@/types/note";
import { NoteCard } from "@/components/NoteCard";

type NoteListProps = {
  notes: Note[];
  emptyMessage?: string;
};

export function NoteList({ notes, emptyMessage = "No notes yet." }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <p className="w-full rounded-xl border border-dashed border-zinc-700 p-8 text-center text-zinc-400">
        {emptyMessage}
      </p>
    );
  }
  return (
    <ul className="grid w-full gap-4 sm:grid-cols-2">
      {notes.map((note) => (
        <li key={note.id}>
          <NoteCard note={note} />
        </li>
      ))}
    </ul>
  );
}
