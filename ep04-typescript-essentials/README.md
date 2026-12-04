# Episode 4: TypeScript Essentials for Next.js

Code for **JavaScript Master, Next.js series, Episode 4**. This is the JM Notes app from [Episode 3](../ep03-arrays-objects-async), plus:

- a new `types/note.ts` with `Tag` (a union of the real tags), `Author`, the `Note` interface and `NoteSort`
- every helper in `utils/notes.ts` typed (inputs **and** return types), a new `sortNotes` built on `Record<NoteSort, ...>`, and an `isTag` type guard
- `app/notes/page.tsx` uses Next.js' generated `PageProps<"/notes">` and narrows `?tag=` (`string | string[] | undefined`) down to a `Tag` with `typeof` + `isTag`
- a new `npm run typecheck` script (`next typegen && tsc --noEmit`)
- `"allowImportingTsExtensions": true` in `tsconfig.json`, so the `.ts` scratch files can import `../../utils/notes.ts` and still pass the type checker
- `scratch/ep04/`: the four theory demos, a Node test drive, and the viewer challenge

Built with Next.js 16.4.6, React 19.3.0, TypeScript 5.9, Node.js v24 (Node 22.18+ runs `.ts` files directly by stripping types).

## What is in here

| Path | What it is |
|---|---|
| `scratch/ep04/01-basics.ts` | Annotations, inference, and the `"2" + 3 = 23` bug that only the type checker catches |
| `scratch/ep04/02-shapes.ts` | `type` vs `interface`, optional `?`, `extends`, intersection `&` |
| `scratch/ep04/03-unions.ts` | Union types, literal types, narrowing with `switch` and `typeof` |
| `scratch/ep04/04-generics.ts` | Generics lite: `first<T>`, `Array<T>`, `Promise<T>`, `Record<K, V>` |
| `types/note.ts` | **The hands-on:** `Tag`, `Author`, `Note`, `NoteSort` |
| `utils/notes.ts` | Every helper typed, plus `sortNotes` and the `isTag` type guard |
| `app/notes/page.tsx` | Typed props (`Note`, `PageProps<"/notes">`) and safe `?tag=` handling |
| `scratch/ep04/try-types.ts` | Test drive of the typed helpers in plain Node |
| `scratch/ep04/challenge.ts` | **Viewer challenge:** build `NoteWithAuthor` with an intersection |
| `scratch/ep04/challenge-solution.ts` | One possible answer (no peeking!) |
| `logs/` | The real terminal output shown in the video (including the real type errors before the fixes) |
| `scratch/ep03/`, `scratch/demos/`, `scratch/*.js` | Earlier episodes' files, kept so the project keeps growing |

## Run it

```bash
npm install                          # only the first time
node scratch/ep04/01-basics.ts       # ...and the other demos
npm run typecheck                    # next typegen && tsc --noEmit
node scratch/ep04/try-types.ts
npm run dev                          # http://localhost:3000/notes, /notes?tag=react, /notes?tag=reakt
npm run build
```

The two real errors from the video (before the fixes):

```
app/notes/page.tsx(30,41): error TS2345: Argument of type 'string' is not assignable to parameter of type 'Tag'.
utils/notes.ts(4,44): error TS2820: Type '"reakt"' is not assignable to type 'Tag'. Did you mean '"react"'?
```

## Viewer challenge

Open `scratch/ep04/challenge.ts`. `NoteWithAuthor` is currently just `Note`, so `author` might be `undefined`.
Rewrite it with an **intersection** (`&`) so `author` is required, then delete the `// @ts-expect-error` line.
`npm run typecheck` must pass, and `node scratch/ep04/challenge.ts` prints:

```
[
  'Learn JS, by Ada',
  'Read the docs, by Linus',
  'Master reduce, by Grace'
]
```

Post your type in the YouTube comments.
