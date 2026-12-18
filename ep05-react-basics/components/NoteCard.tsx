import type { Note } from "@/types/note";

type NoteCardProps = {
  note: Note;
};

export function NoteCard({ note }: NoteCardProps) {
  const { title, body, tags, author, createdAt } = note;
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-zinc-700 bg-zinc-900 p-5">
      <h3 className="text-2xl font-semibold">{title}</h3>
      {body && <p className="text-zinc-300">{body}</p>}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-zinc-800 px-3 text-sm text-yellow-300">
            {tag}
          </span>
        ))}
      </div>
      <p className="mt-auto text-sm text-zinc-500">
        by {author?.name ?? "unknown"} · {createdAt}
      </p>
    </article>
  );
}
