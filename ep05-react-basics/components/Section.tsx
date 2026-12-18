import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  children: ReactNode; // whatever you put BETWEEN <Section> and </Section>
};

export function Section({ title, children }: SectionProps) {
  return (
    <section className="flex w-full flex-col items-center gap-5">
      <h2 className="text-2xl font-semibold text-zinc-300">{title}</h2>
      {children}
    </section>
  );
}
