# Episode 5: React Basics: Components, JSX & Props

Code for **JavaScript Master, Next.js series, Episode 5**. This is the JM Notes app from [Episode 4](../ep04-typescript-essentials), plus:

- a new `components/` folder with three React components written in TypeScript + Tailwind CSS:
  - `NoteCard.tsx`: one note as a card (title, body, tag badges, author and date), with typed props using `Note` from `@/types/note`
  - `NoteList.tsx`: takes `notes: Note[]`, renders a grid with a stable `key={note.id}`, and shows a friendly empty state when there are no notes
  - `Section.tsx`: a wrapper that shows the special `children` prop
- an optional `body?` field on `Note` in `types/note.ts`, filled in for the seed notes in `utils/notes.ts`
- `app/notes/page.tsx` now composes `Section` + `NoteList` instead of repeating the same card markup for every note
- `scratch/ep05/`: the JSX-rules demo and the viewer challenge

Built with Next.js 16.4.6, React 19.3.0, TypeScript 5.9, Tailwind CSS 4.3, Node.js v24.

## What is in here

| Path | What it is |
|---|---|
| `scratch/ep05/01-jsx-rules.tsx` | JSX rules: `className`, closed tags, one parent element, `{expressions}` |
| `components/NoteCard.tsx` | **The hands-on:** a single note card with typed props |
| `components/NoteList.tsx` | **The hands-on:** a list of `NoteCard`s with `key={note.id}` and an empty state (`emptyMessage?`) |
| `components/Section.tsx` | A titled wrapper that renders `children` |
| `app/notes/page.tsx` | Composes `Section` and `NoteList`, keeps the tag filter from Episode 4 |
| `types/note.ts` | The `Note` interface, now with an optional `body?` |
| `scratch/ep05/challenge.tsx` | **Viewer challenge:** add a `pinned` badge prop to `NoteCard` |
| `scratch/ep05/challenge-solution.tsx` | One possible answer (no peeking!) |
| `logs/` | The real terminal output shown in the video (including the real JSX, key and prop errors before the fixes) and `logs/shots/` with screenshots of each stage |
| `scratch/ep03/`, `scratch/ep04/`, `scratch/demos/`, `scratch/*.js` | Earlier episodes' files, kept so the project keeps growing |

## Run it

```bash
npm install                          # only the first time
npm run typecheck                    # next typegen && tsc --noEmit
npm run lint                         # ESLint (it warns about missing keys in lists)
npm run dev                          # http://localhost:3000/notes, /notes?tag=react, /notes?tag=reakt
npm run build
```
