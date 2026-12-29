import { CaseStudy } from '../cases/types';
import { contact } from '../content/contact';
import { cardId } from '../navigation';
import { CaseCard } from './CaseCard';
import { CodingProjects } from './CodingProjects';

interface WorkProps {
  cases: CaseStudy[];
  communityLine: boolean;
  codingProjects: boolean;
  onOpen(study: CaseStudy): void;
}

export const Work: React.FC<WorkProps> = ({ cases, communityLine, codingProjects, onOpen }) => {
  const last = cases[cases.length - 1];
  return (
    <section id="work" className="work">
      <h2 className="visually-hidden">Work</h2>
      {cases.slice(0, -1).map(study => (
        <CaseCard key={study.id} id={cardId(study)} study={study} onOpen={onOpen} />
      ))}
      {/* The last project and the other work share one screen, so the section has a clear end. */}
      <div id={last && cardId(last)} className="work-end">
        {last && <CaseCard study={last} onOpen={onOpen} />}
        <div className="more-work">
          {communityLine && (
            <p className="community-line">
              Also: a student community feature. 40% of users engaged within a week.
            </p>
          )}
          {codingProjects && <CodingProjects />}
          <p>I've also built games and web apps.</p>
          <a className="text-link" href={contact.gitHub} target="_blank" rel="noopener noreferrer">
            See other projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
};
