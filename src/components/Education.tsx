import React from 'react';
import Section from './Section';
import { education } from '@/content';

const Education: React.FC = () => (
  <Section id="education" title="Education" command="column -t education.tsv">
    <ul className="space-y-10">
      {education.map((item) => (
        <li key={item.degree} className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <h3 className="text-lg font-bold md:text-xl">{item.degree}</h3>
            <p>{item.school}</p>
            <p className="text-amber">{item.period}</p>
          </div>
          <div className="md:pt-0.5">
            <p>GPA {item.gpa} out of 10</p>
            <div aria-hidden="true" className="mt-2 h-3 bg-line">
              <div
                className="h-full bg-[repeating-linear-gradient(90deg,theme(colors.phosphor)_0_6px,transparent_6px_8px)]"
                style={{ width: `${item.gpa * 10}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Education;
