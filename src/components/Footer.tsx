import React from 'react';

const Footer: React.FC = () => (
  <footer className="flex flex-wrap justify-between gap-x-8 border-t border-line py-8 text-sm text-dim">
    <p>© {new Date().getFullYear()} Meghan Tashi. All rights reserved.</p>
    <p>Built with React, TypeScript, and Tailwind CSS.</p>
  </footer>
);

export default Footer;
