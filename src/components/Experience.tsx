import React from 'react';
import Section from './Section';
import { experience, paper } from '@/content';

const Experience: React.FC = () => (
  <Section id="experience" title="Experience" command="git log --graph work/">
    <ol>
      {experience.map((job) => (
        <li key={job.company} className="relative border-l border-phosphor/40 pb-14 pl-7 last:pb-0 md:pl-10">
          <span
            aria-hidden="true"
            className={`absolute -left-[7px] top-2 h-[13px] w-[13px] border-2 border-phosphor ${
              job.current ? 'bg-phosphor' : 'bg-void'
            }`}
          />
          <h3 className="text-lg font-bold md:text-xl">
            {job.position}
            {job.current && <span className="ml-3 whitespace-nowrap text-sm font-medium text-phosphor">(HEAD)</span>}
          </h3>
          <p>
            {job.company}, {job.location}
          </p>
          <p className="text-amber">{job.period}</p>
          <ul className="mt-5 max-w-[78ch] space-y-3 text-dim">
            {job.responsibilities.map((item) => (
              <li key={item} className="relative pl-6 before:absolute before:left-0 before:text-phosphor before:content-['+']">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>

    <h3 className="mb-5 mt-20 text-2xl font-extrabold tracking-tight text-phosphor">Publication</h3>
    <article className="max-w-[78ch]">
      <h4 className="text-lg font-bold md:text-xl">{paper.title}</h4>
      <p>{paper.journal}</p>
      <p className="text-amber">{paper.details}</p>
      <p className="mt-5 text-dim">{paper.summary}</p>
    </article>
  </Section>
);

export default Experience;
