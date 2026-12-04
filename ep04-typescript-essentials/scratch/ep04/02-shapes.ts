// Demo 2: describing objects with `type` and `interface`
export {};

type Author = { name: string };            // a type alias

interface Note {                           // an interface
  id: number;
  title: string;
  tags: string[];
  pinned?: boolean;                        // optional
  author?: Author;
}

interface VideoNote extends Note {         // interfaces extend...
  url: string;
}

type Dated = { createdAt: string };
type DatedNote = Note & Dated;             // ...types intersect with &

const ep4: VideoNote = { id: 6, title: "Plan Ep 4", tags: ["video"], url: "youtu.be/jm" };
const draft: DatedNote = { id: 7, title: "Draft", tags: [], createdAt: "2026-12-04" };

const describe = (note: Note): string =>
  `${note.title} by ${note.author?.name ?? "unknown"}${note.pinned ? " (pinned)" : ""}`;

console.log(describe(ep4));
console.log(describe({ ...draft, pinned: true, author: { name: "Ada" } }));
console.log("keys:", Object.keys(ep4).join(", "));
