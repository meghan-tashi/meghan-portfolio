import React from 'react';
import Section from './Section';
import { about } from '@/content';

const facts: [string, string[]][] = [
  ['Location', [about.location]],
  ['Languages', about.languages],
  ['Interests', about.interests],
];

const About: React.FC = () => (
  <Section id="about" title="About" command="cat about.txt">
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <p className="max-w-[62ch] text-base leading-8 md:text-lg md:leading-9">{about.profile}</p>
      <dl className="space-y-6">
        {facts.map(([label, values]) => (
          <div key={label} className="grid gap-x-6 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <dt className="text-amber">{label}</dt>
            <dd>
              {values.map((value) => (
                <p key={value}>{value}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default About;
