import { CSSProperties, PointerEvent, useRef, useState } from 'react';
import { plainClick } from '../links';
import { Stop } from '../navigation';
import { letters } from './Typed';

interface LinesProps {
  stops: Stop[];
  current: number;
  href(id: string): string;
  onGo(id: string): void;
  /** On the first page they wait for the headline. Later they come in sooner. */
  isFirst: boolean;
}

/** The lines on the left. They spread out when the mouse comes near, and the one under it types its name. */
export const Lines: React.FC<LinesProps> = ({ stops, current, href, onGo, isFirst }) => {
  const nav = useRef<HTMLElement>(null);
  const [still, setStill] = useState<number | null>(null);

  const spread = ({ clientY }: PointerEvent) => {
    // The line closest to the mouse stays where it is, the others move away from it.
    const distances = Array.from(nav.current!.querySelectorAll('a'), line => {
      const { top, height } = line.getBoundingClientRect();
      return Math.abs(top + height / 2 - clientY);
    });
    setStill(distances.indexOf(Math.min(...distances)));
  };

  const style = { '--count': stops.length, ...(still !== null && { '--still': still }) };
  return (
    <nav
      ref={nav}
      className={`lines${isFirst ? '' : ' is-later'}${still === null ? '' : ' is-near'}`}
      aria-label="On this page"
      style={style as CSSProperties}
      onPointerEnter={spread}
      onPointerLeave={() => setStill(null)}
    >
      <ul>
        {stops.map(({ id, name, isPart }, i) => (
          <li key={id}>
            <a
              className={isPart ? 'is-part' : undefined}
              href={href(id)}
              aria-label={name}
              aria-current={i === current ? 'true' : undefined}
              onClick={plainClick(() => onGo(id))}
            >
              <i />
              <span className="lines-name"><span>{letters(name, 0, 'last')}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
