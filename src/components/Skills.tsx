import React from 'react';
import Section from './Section';
import { skills } from '@/content';

const Skills: React.FC = () => (
  <Section id="skills" title="Skills" command="tree skills/">
    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group) => (
        <div key={group.title}>
          <h3 className="mb-1 font-bold text-amber">{group.title}</h3>
          <ul className="tree">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
