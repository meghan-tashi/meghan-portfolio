import React from 'react';

interface ProjectProps {
  title: string;
  description: string;
  technologies: string[];
}

const Project: React.FC<ProjectProps> = ({ title, description, technologies }) => (
  <div className="mb-4 p-3 bg-terminal-bg/30 border border-terminal-border rounded-md">
    <h3 className="text-terminal-green font-bold">{title}</h3>
    <p className="my-2 text-terminal-output">{description}</p>
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech, i) => (
        <span key={i} className="px-2 py-0.5 bg-terminal-bg border border-terminal-border rounded text-xs">
          {tech}
        </span>
      ))}
    </div>
  </div>
);

interface Certification {
  name: string;
  issuer: string;
}

const Projects: React.FC = () => {
  const projects = [
    {
      title: "An Exploitable App",
      description:
        "Developed an intentionally vulnerable full-stack web application to demonstrate and test common web security flaws. The project includes Cross-Site Request Forgery, open redirects, sensitive data exposure, and missing access control vulnerabilities, and it was used for manual and tool-based assessment validation.",
      technologies: ["Java", "Spring Boot", "MySQL", "Web Security"],
    },
    {
      title: "Hacker Methodology Manager",
      description:
        "Developed a centralized tool to organize and track offensive security methodologies and testing checklists. It supports tagging and categorization by methodology type, includes search functionality, a lightweight UI, and an offline-first design for portability. The project is currently being expanded with a local database backend, user-defined modules, and real-time synchronization for collaborative workflows.",
      technologies: ["Security Tooling", "UI/UX", "Local Storage", "Planning"],
    },
  ];

  const certifications: Certification[] = [
    {
      name: "Certified Penetration Testing Professional (C|PENT)",
      issuer: "EC-Council",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl text-terminal-yellow font-bold mb-4">// Projects</h2>
        {projects.map((project, i) => (
          <Project key={i} {...project} />
        ))}
      </div>

      <div>
        <h2 className="text-xl text-terminal-yellow font-bold mb-4">// Certifications</h2>
        {certifications.map((cert, i) => (
          <div
            key={i}
            className="mb-4 bg-terminal-bg/20 p-3 border border-terminal-border rounded-md text-terminal-text"
          >
            <h3 className="font-semibold">{cert.name}</h3>
            <p className="text-terminal-blue text-sm">{cert.issuer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;