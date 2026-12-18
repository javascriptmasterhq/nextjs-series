// Episode 5 viewer challenge: add a "pinned" badge prop to NoteCard.
// 1. Add an optional "pinned" prop (a boolean) to NoteCardProps.
// 2. Read it in the component, defaulting to false.
// 3. When it is true, show a PINNED badge next to the title.
// Then delete the @ts-expect-error line. npm run typecheck must pass.
import type { Note } from "@/types/note";

type NoteCardProps = {
  note: Note;
};

export function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="rounded-xl border border-zinc-700 p-5">
      <h3 className="text-2xl font-semibold">{note.title}</h3>
    </article>
  );
}

const note: Note = { id: 2, title: "Ship Ep 2", tags: ["video"], createdAt: "2026-11-20", pinned: true };

// Once your prop exists, this should compile:
// @ts-expect-error pinned is not a prop yet
export const preview = <NoteCard note={note} pinned={note.pinned} />;
