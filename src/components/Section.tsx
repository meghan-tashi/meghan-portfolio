import React from 'react';
import type { SectionId } from '@/content';

export const Prompt: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="[overflow-wrap:anywhere]">
    <span className="text-phosphor">meghan@0xMegs</span>
    <span className="text-dim">:~$ </span>
    {children}
  </p>
);

interface SectionProps {
  id: SectionId;
  title: string;
  /** The command whose output format this section borrows. */
  command: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, command, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-line py-16 [&:not(:first-child)]:border-t md:py-24">
    <div aria-hidden="true">
      <Prompt>{command}</Prompt>
    </div>
    <h2 id={`${id}-title`} className="mb-10 mt-3 text-3xl font-extrabold tracking-tight text-phosphor md:text-4xl">
      {title}
    </h2>
    {children}
  </section>
);

export default Section;
