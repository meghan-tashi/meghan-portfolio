import React, { useState } from 'react';
import Section from './Section';
import { contacts, email } from '@/content';

const Contact: React.FC = () => {
  const [status, setStatus] = useState('Copy email');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed, select it instead');
    }
    setTimeout(() => setStatus('Copy email'), 2500);
  };

  return (
    <Section id="contact" title="Contact" command="cat contact.txt">
      <dl className="space-y-3">
        {contacts.map(({ label, value, href }) => (
          <div key={label} className="grid gap-x-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
            <dt className="text-amber">{label}</dt>
            <dd className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={href}
                className="link [overflow-wrap:anywhere]"
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {value}
              </a>
              {label === 'Email' && (
                <button
                  type="button"
                  onClick={copy}
                  aria-live="polite"
                  className="border border-line px-2.5 text-sm text-dim hover:border-phosphor hover:text-phosphor"
                >
                  {status}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Contact;
