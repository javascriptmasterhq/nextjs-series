// Demo 3: union types and narrowing
export {};

type Status = "draft" | "published" | "archived";   // only these three strings
type Id = number | string;

const label = (status: Status): string => {
  switch (status) {
    case "draft": return "draft: still writing";
    case "published": return "published: live";
    case "archived": return "archived: put away";
  }
};

const normalise = (id: Id): number => {
  if (typeof id === "string") return Number(id);     // here id is a string
  return id;                                         // here id is a number
};

console.log(label("draft"), "|", label("published"));
console.log(normalise("42") + normalise(8));
