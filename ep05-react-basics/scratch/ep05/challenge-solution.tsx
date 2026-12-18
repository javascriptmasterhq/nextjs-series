// Episode 5 viewer challenge: one possible solution.
import type { Note } from "@/types/note";

type NoteCardProps = {
  note: Note;
  pinned?: boolean;
};

export function NoteCard({ note, pinned = false }: NoteCardProps) {
  return (
    <article className="rounded-xl border border-zinc-700 p-5">
      <h3 className="flex items-center gap-3 text-2xl font-semibold">
        {note.title}
        {pinned && (
          <span className="rounded bg-yellow-400 px-2 text-xs font-bold text-zinc-950">PINNED</span>
        )}
      </h3>
    </article>
  );
}

const note: Note = { id: 2, title: "Ship Ep 2", tags: ["video"], createdAt: "2026-11-20", pinned: true };

// Once your prop exists, this should compile:
export const preview = <NoteCard note={note} pinned={note.pinned} />;
