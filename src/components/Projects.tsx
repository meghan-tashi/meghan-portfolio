import React from 'react';
import Section from './Section';
import { certification, projects } from '@/content';

const Projects: React.FC = () => (
  <Section id="projects" title="Projects" command="cat projects/*/README.md">
    <div className="grid border border-line lg:grid-cols-2">
      {projects.map((project) => (
        <article
          key={project.title}
          className="flex flex-col border-line p-6 [&:not(:first-child)]:border-t md:p-9 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0"
        >
          <h3 className="text-lg font-bold md:text-xl">
            {project.href ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="link">
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="mb-7 mt-4 text-dim">{project.description}</p>
          <div className="flex flex-1 flex-col">
            <h4>{project.listLabel}</h4>
            <ul className="mb-7">
              {project.list.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="shrink-0 text-phosphor">
                    [+]
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-amber">{project.technologies.join(', ')}</p>
          </div>
        </article>
      ))}
    </div>

    <h3 className="mb-5 mt-20 text-2xl font-extrabold tracking-tight text-phosphor">Certification</h3>
    <p className="text-lg font-bold md:text-xl">{certification.name}</p>
    <p className="text-amber">Issued by {certification.issuer}</p>
  </Section>
);

export default Projects;
