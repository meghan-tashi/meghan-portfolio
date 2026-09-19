import React from 'react';

interface ExperienceItemProps {
  position: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  responsibilities: string[];
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({
  position,
  company,
  location,
  period,
  duration,
  responsibilities,
}) => (
  <div className="mb-6 bg-terminal-bg/30 p-4 border border-terminal-border rounded-md">
    <h3 className="text-terminal-green font-bold">{position}</h3>
    <div className="flex flex-wrap justify-between mb-2">
      <span className="text-terminal-text">{company} – {location}</span>
      <span className="text-terminal-blue">
        <span className="text-sm">{period}</span> <span className="text-xs">({duration})</span>
      </span>
    </div>
    <ul className="list-disc pl-5 text-terminal-output">
      {responsibilities.map((item, i) => (
        <li key={i} className="mb-1">{item}</li>
      ))}
    </ul>
  </div>
);

// ----------------------------
// Main Component
// ----------------------------

const Experience: React.FC = () => {
  const experiences: ExperienceItemProps[] = [
    {
      position: "Security Researcher (Intern)",
      company: "VRSECLabs",
      location: "Remote",
      period: "Oct 2025 — Dec 2025",
      duration: "3 months",
      responsibilities: [
        "Conducting comprehensive web application penetration tests on VRSECLabs’ private targets to identify vulnerabilities and assess exploitability.",
        "Designing and executing custom recon, enumeration, and exploitation workflows using advanced tools and scripting to enhance coverage.",
        "Documenting findings with clear technical reports and collaborating with the development team to support vulnerability triage and secure coding initiatives.",
      ],
    },
    {
      position: "Junior Cyber Security Analyst",
      company: "ShieldByte Infosec Pvt. Ltd.",
      location: "Mumbai, India",
      period: "Dec 2025 — Present",
      duration: "Current",
      responsibilities: [
        "Conducted end-to-end Vulnerability Assessment and Penetration Testing (VAPT) across web applications, APIs, Android applications, and network infrastructure for multiple clients.",
        "Exploited vulnerabilities to develop proof-of-concept (PoC) demonstrations showcasing real-world business impact and risk exposure.",
        "Directly engaged with clients throughout engagements — scoping assessments, clarifying requirements, and presenting findings and remediation guidance.",
        "Authored detailed technical reports covering reproduction steps, payloads, impact analysis, and mitigation recommendations for each engagement.",
        "Performed re-testing and validation to confirm effective remediation and secure closure of identified vulnerabilities.",
      ],
    },
  ];

  const technicalPapers = [
    {
      title: "An Exploitable App",
      publication: "International Research Journal of Modernization in Engineering, Technology and Science (IRJMETS) — Peer-reviewed, Open Access, Fully Refereed Journal. Impact Factor: 7.868, ISSN: 2582-5208.",
      summary:
        "Published in IRJMETS, Vol. 5, Issue 2, Feb 2023. The paper presents an intentionally vulnerable full-stack web application demonstrating common flaws such as CSRF, open redirects, sensitive data exposure, and missing access control, along with exploitation and mitigation analysis.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Professional Experience */}
      <div>
        <h2 className="text-xl text-terminal-yellow font-bold mb-4">// Professional Experience</h2>
        {experiences.map((exp, i) => (
          <ExperienceItem key={i} {...exp} />
        ))}
      </div>

      {/* Technical Publications */}
      <div>
        <h2 className="text-xl text-terminal-yellow font-bold mb-4">// Technical Publications</h2>
        {technicalPapers.map((paper, i) => (
          <div key={i} className="mb-6 bg-terminal-bg/30 p-4 border border-terminal-border rounded-md">
            <h3 className="text-terminal-green font-bold">{paper.title}</h3>
            <p className="text-terminal-text mb-2 italic">{paper.publication}</p>
            <p className="text-terminal-output leading-relaxed">{paper.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
