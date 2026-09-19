import React from 'react';

const SkillCategory: React.FC<{ title: string; skills: string[] }> = ({ title, skills }) => (
  <div className="mb-4">
    <h3 className="text-terminal-blue font-semibold mb-2">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, i) => (
        <span key={i} className="px-2 py-1 bg-terminal-bg border border-terminal-border rounded text-sm">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Cybersecurity",
      skills: ["Web App Pentesting", "Network Pentesting", "API Security", "Android Security", "Vulnerability Assessment", "OWASP Top 10", "Reconnaissance", "Enumeration", "Exploitation", "Privilege Escalation"]
    },
    {
      title: "Systems & Tools",
      skills: ["Linux (Kali, Ubuntu)", "macOS", "Bash Scripting", "VirtualBox", "VMware", "Nessus", "MobSF", "Frida", "Objection", "ADB", "Apktool", "Burp Suite", "Caido", "Nmap", "SQLMap", "ffuf", "Nuclei"]
    },
    {
      title: "Productivity & Workflow Tools",
      skills: ["Postman", "Visual Studio Code", "Notion", "Git", "Bash", "Security Documentation"]
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Initiative", "Time Management", "Communication", "Teamwork"]
    }
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-xl text-terminal-yellow font-bold mb-4">{"// Technical Skills"}</h2>

      {skillCategories.map((category, i) => (
        <SkillCategory key={i} title={category.title} skills={category.skills} />
      ))}
    </div>
  );
};

export default Skills;