// Demo 4: generics lite, a type that takes a type
export {};

function first<T>(list: T[]): T | undefined {
  return list[0];
}

const n = first([10, 20, 30]);          // T = number
const s = first(["js", "ts"]);          // T = string
const nothing = first<boolean>([]);     // T = boolean, written by hand

// You already use generics every day:
const titles: Array<string> = ["Learn JS", "Plan Ep 4"];
const later: Promise<number> = Promise.resolve(4);
const counts: Record<string, number> = { js: 3, video: 2 };

console.log(n, s, nothing);
console.log(titles.length, await later, counts.js);
