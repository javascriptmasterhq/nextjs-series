// Episode 5, demo 1: JSX rules. JSX is JavaScript, so every tag is an expression.
import type { ReactNode } from "react";

const episode = 5;
const tags = ["js", "react"];

export function JsxRules(): ReactNode {
  return (
    <section className="rules">
      {/* 1. One parent element. A fragment <>...</> groups without adding a div. */}
      <h1 className="title">Episode {episode}</h1>
      {/* 2. class becomes className, and { } drops any JavaScript expression in. */}
      <p>{tags.join(", ").toUpperCase()}</p>
      {/* 3. Every tag closes, even the ones HTML lets you leave open. */}
      <br />
      {/* 4. JS values: strings, numbers and elements render. true, false, null render nothing. */}
      <p>{episode > 4 && "We know TypeScript now."}</p>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </section>
  );
}
