import React from 'react';

const About: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl text-terminal-yellow font-bold">{"// Professional Profile"}</h2>
      <p className="text-terminal-output leading-relaxed">
        Cyber Security Analyst with hands-on experience in vulnerability assessment, penetration testing, and security research across web applications, APIs, Android applications, and network environments. I focus on recon, enumeration, exploitation, and technical reporting while collaborating with development teams to drive effective remediation and secure product outcomes.
      </p>

      <h2 className="text-xl text-terminal-yellow font-bold">{"// Languages"}</h2>
      <ul className="list-disc pl-6 text-terminal-output">
        <li className="mb-1">English: Fluent</li>
        <li className="mb-1">Hindi: Native</li>
        <li className="mb-1">Marathi: Fluent</li>
      </ul>

      <h2 className="text-xl text-terminal-yellow font-bold">{"// Interests"}</h2>
      <ul className="list-disc pl-6 text-terminal-output">
        <li className="mb-1">Web application pentesting</li>
        <li className="mb-1">Network pentesting and reconnaissance</li>
        <li className="mb-1">API security and Android security</li>
        <li className="mb-1">Vulnerability assessment and exploitation</li>
        <li className="mb-1">Privilege escalation and security research</li>
        <li className="mb-1">Security tooling, automation, and reporting</li>
      </ul>
    </div>
  );
};

export default About;