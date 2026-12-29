import { CSSProperties, Fragment, ReactNode, useEffect, useState } from 'react';
import { TITLE_MARGIN, useRevealOnView } from '../hooks/useRevealOnView';

/** Time per letter in ms. --key in tokens.scss is the same number. */
const KEY = 24;
/** The stop between two lines, counted in letters. */
const STOP = 10;

/** A piece in { em } is black, the rest of the title is grey. */
type Piece = string | { em: string };

const textOf = (piece: Piece) => (typeof piece === 'string' ? piece : piece.em);

/**
 * Splits a text into letters that become visible one after the other, starting with number `from`.
 * All of them are there from the start, so nothing moves while they appear.
 */
export function letters(text: string, from = 0, end?: 'stop' | 'last'): ReactNode {
  const all = Array.from(text);
  return all.map((letter, i) => {
    const isEnd = i === all.length - 1;
    const style = { '--i': from + i, ...(isEnd && end === 'stop' && { '--hold': STOP + 1 }) };
    return (
      <span key={i} className={isEnd && end === 'last' ? 'letter last' : 'letter'} style={style as CSSProperties}>
        {letter}
      </span>
    );
  });
}

interface TypedProps {
  as: 'h1' | 'h2';
  lines: Piece[][];
}

/** A title that types itself, like someone writing an invitation. Only invitations do. */
export const Typed: React.FC<TypedProps> = ({ as: Title, lines }) => {
  const { ref, isVisible } = useRevealOnView<HTMLHeadingElement>(TITLE_MARGIN);
  const [isDone, setIsDone] = useState(false);
  const sentence = lines.map(line => line.map(textOf).join('')).join(' ');

  useEffect(() => {
    if (!isVisible) return;
    // The last letters, and then the cursor blinks three times.
    const timer = setTimeout(() => setIsDone(true), (sentence.length + STOP) * KEY + 2300);
    return () => clearTimeout(timer);
  }, [isVisible, sentence]);

  let next = 0;
  return (
    <Title
      ref={ref}
      className={`typed${isVisible ? ' is-visible' : ''}${isDone ? ' is-done' : ''}`}
      aria-label={sentence}
    >
      {lines.map((line, n) => {
        const isLastLine = n === lines.length - 1;
        const pieces = line.map((piece, i) => {
          const text = textOf(piece);
          const isEnd = i === line.length - 1;
          const typed = letters(text, next, isEnd ? (isLastLine ? 'last' : 'stop') : undefined);
          next += Array.from(text).length;
          return typeof piece === 'string' ? <Fragment key={i}>{typed}</Fragment> : <em key={i}>{typed}</em>;
        });
        next += STOP;
        return (
          <Fragment key={n}>
            {n > 0 && ' '}
            <span className="typed-line">{pieces}</span>
          </Fragment>
        );
      })}
    </Title>
  );
};
