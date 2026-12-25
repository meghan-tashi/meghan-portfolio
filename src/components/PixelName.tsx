import React from 'react';

const glyphs: Record<string, string[]> = {
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
};

const layOut = (word: string, top: number) => {
  const cells: { x: number; y: number }[] = [];
  let left = 0;
  for (const letter of word) {
    glyphs[letter].forEach((row, y) =>
      [...row].forEach((bit, x) => bit === '1' && cells.push({ x: left + x, y: top + y }))
    );
    left += glyphs[letter][0].length + 1;
  }
  return { cells, end: left };
};

const first = layOut('MEGHAN', 0);
const last = layOut('TASHI', 9);

/** The name in pixel blocks, printed column by column, with the cursor resting at the end. */
const PixelName: React.FC = () => (
  <h1>
    <span className="sr-only">Meghan Tashi</span>
    <svg viewBox="0 0 35 16" aria-hidden="true" className="phosphor-glow block w-full max-w-[36rem] fill-phosphor">
      {[...first.cells, ...last.cells].map(({ x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="0.88"
          height="0.88"
          className="motion-safe:animate-print"
          style={{ animationDelay: `${150 + x * 22}ms` }}
        />
      ))}
      <rect x={last.end} y={9} width="3.88" height="6.88" className="motion-safe:animate-blink" />
    </svg>
  </h1>
);

export default PixelName;
