import { plainClick } from '../links';

interface HeaderProps {
  hasWork: boolean;
  /** Id of the section someone is in. A project belongs to Work. */
  current: string;
  /** Leads to a section of the main page, or to its top. */
  onGo(id: string): void;
}

export const Header: React.FC<HeaderProps> = ({ hasWork, current, onGo }) => {
  const sections = [
    ...(hasWork ? [{ id: 'work', name: 'Work' }] : []),
    { id: 'about', name: 'About' },
    { id: 'contact', name: 'Contact' },
  ];
  return (
    <header className="header">
      <a className="header-name" href="#top" onClick={plainClick(() => onGo('intro'))}>Olha Balahush</a>
      <nav aria-label="Main">
        {sections.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === current ? 'true' : undefined}
            onClick={plainClick(() => onGo(id))}
          >
            {name}
          </a>
        ))}
      </nav>
    </header>
  );
};
