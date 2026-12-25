import React, { useEffect, useRef, useState } from 'react';
import { about, files, sections, type SectionId } from '@/content';

interface Entry {
  id: number;
  input: string;
  output: React.ReactNode;
}

const commands: [string, string][] = [
  ['ls', 'list the files here'],
  ['cat <file>', 'read one, e.g. cat skills'],
  ['grep <word>', 'search everything, e.g. grep android'],
  ['open <section>', 'jump to it on the page'],
  ['whoami', 'who is behind this'],
  ['clear', 'empty the screen'],
];

const suggestions = ['whoami', 'ls', 'grep burp', 'open contact'];

const words = ['cat', 'clear', 'grep', 'help', 'ls', 'open', 'whoami'];

const toSection = (name = ''): SectionId | undefined =>
  sections.find((id) => id === name.toLowerCase().replace(/^\.\//, '').replace(/\.txt$/, ''));

const Failure: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className="text-amber">{children}</p>;

const grep = (term: string) => {
  const needle = term.toLowerCase();
  const matches = sections.flatMap((id) =>
    files[id].flatMap((line) => {
      const at = line.toLowerCase().indexOf(needle);
      return at === -1 ? [] : [{ id, line, at }];
    })
  );
  if (!matches.length) return <Failure>No matches for “{term}”. Try grep android.</Failure>;

  return (
    <ul>
      {matches.slice(0, 8).map(({ id, line, at }, i) => {
        const start = Math.max(0, at - 28);
        const end = at + needle.length;
        return (
          <li key={i}>
            <span className="text-dim">{id}: </span>
            {start > 0 && '…'}
            {line.slice(start, at)}
            <mark className="bg-transparent font-bold text-phosphor">{line.slice(at, end)}</mark>
            {line.slice(end, end + 36)}
            {end + 36 < line.length && '…'}
          </li>
        );
      })}
      {matches.length > 8 && <li className="text-dim">and {matches.length - 8} more</li>}
    </ul>
  );
};

const execute = (input: string): React.ReactNode => {
  const [name, ...args] = input.split(/\s+/);
  const argument = args.join(' ');
  const section = toSection(argument);

  switch (name.toLowerCase()) {
    case 'help':
      return (
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5">
          {commands.map(([usage, description]) => (
            <React.Fragment key={usage}>
              <dt className="text-phosphor">{usage}</dt>
              <dd className="text-dim">{description}</dd>
            </React.Fragment>
          ))}
        </dl>
      );
    case 'ls':
      return (
        <ul className="flex flex-wrap gap-x-6">
          {sections.map((id) => (
            <li key={id}>{id}.txt</li>
          ))}
        </ul>
      );
    case 'cat':
      if (!argument) return <Failure>cat needs a file. Run ls to see them.</Failure>;
      if (!section) return <Failure>cat: {argument}: no such file. Run ls to see them.</Failure>;
      return files[section].map((line) => <p key={line}>{line}</p>);
    case 'grep':
      return argument ? grep(argument) : <Failure>grep needs a word, e.g. grep android</Failure>;
    case 'open':
      if (!section) return <Failure>open needs a section: {sections.join(', ')}</Failure>;
      document.getElementById(section)?.scrollIntoView();
      return <p className="text-dim">Opened {section}</p>;
    case 'whoami':
      return (
        <p>
          Meghan Tashi. {about.role}, {about.location}.
        </p>
      );
    case 'sudo':
      return <Failure>Permission denied. Nice try, though.</Failure>;
    default:
      return <Failure>{name}: command not found. Run help to see what works.</Failure>;
  }
};

const complete = (value: string): string => {
  const [name, ...args] = value.split(' ');
  const pick = (options: readonly string[], start: string) => {
    const found = options.filter((option) => option.startsWith(start.toLowerCase()));
    return found.length === 1 ? found[0] : null;
  };
  if (!args.length) return name ? pick(words, name) ?? value : value;
  if (name === 'cat' || name === 'open') {
    const match = args[0] && pick(sections, args[0]);
    if (match) return `${name} ${match}`;
  }
  return value;
};

/** A small working shell over the site's own content. */
const Shell: React.FC = () => {
  const [entries, setEntries] = useState<Entry[]>(() => [{ id: 0, input: 'help', output: execute('help') }]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [recall, setRecall] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [entries]);

  const run = (raw: string) => {
    const command = raw.trim();
    setValue('');
    if (!command) return;
    const past = [...history, command];
    setHistory(past);
    setRecall(past.length);
    if (command.toLowerCase() === 'clear') {
      setEntries([]);
      return;
    }
    const output = execute(command);
    setEntries((current) => [...current, { id: nextId.current++, input: command, output }]);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = Math.min(history.length, Math.max(0, recall + (event.key === 'ArrowUp' ? -1 : 1)));
      setRecall(next);
      setValue(history[next] ?? '');
    } else if (event.key === 'Tab' && !event.shiftKey) {
      // Only take over Tab when there is something to complete, so keyboard users can still leave.
      const completed = complete(value);
      if (completed !== value) {
        event.preventDefault();
        setValue(completed);
      }
    }
  };

  return (
    <div className="flex h-[24rem] flex-col bg-pane text-sm leading-6 lg:h-full">
      <div
        ref={screen}
        className="min-h-0 flex-1 cursor-text overflow-y-auto p-5 [overflow-wrap:anywhere] md:p-7"
        onClick={() => {
          if (!window.getSelection()?.toString()) input.current?.focus({ preventScroll: true });
        }}
      >
        <p className="mb-4 text-dim">This shell works. Type a command, or pick one below.</p>
        <div role="log" aria-label="Shell output">
          {entries.map((entry) => (
            <div key={entry.id} className="mb-4">
              <p>
                <span className="text-phosphor">$ </span>
                {entry.input}
              </p>
              {entry.output}
            </div>
          ))}
        </div>
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
          }}
        >
          <label htmlFor="shell-input" className="text-phosphor">
            $<span className="sr-only"> Shell command</span>
          </label>
          <input
            ref={input}
            id="shell-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="try: cat skills"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="min-w-0 flex-1 bg-transparent text-base caret-phosphor placeholder:text-dim/70 focus-visible:outline-none md:text-sm"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-3 md:px-7">
        {suggestions.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => run(command)}
            className="border border-line px-2.5 py-1 text-dim hover:border-phosphor hover:text-phosphor"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Shell;
