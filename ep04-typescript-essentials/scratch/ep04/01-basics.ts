// Demo 1: annotations, inference, and the bug TypeScript catches
export {};

let episode = 4;            // inferred: number
const channel = "JM";       // inferred: the literal type "JM"

function add(a: number, b: number): number {
  return a + b;
}

const fromInput = "2";      // a string, e.g. from a form field
console.log("add:", add(Number(fromInput), 3));
console.log("episode:", episode, "channel:", channel);
