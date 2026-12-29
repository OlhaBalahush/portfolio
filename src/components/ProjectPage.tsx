import { CaseStudy } from '../cases/types';
import { useHeightVariable } from '../hooks/useHeightVariable';
import { CaseCard } from './CaseCard';
import { Question } from './Question';

interface ProjectPageProps {
  study: CaseStudy;
  /** The last project has none and ends with an invitation to write. */
  next?: CaseStudy;
  onOpen(study: CaseStudy): void;
  onWrite(): void;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({ study, next, onOpen, onWrite }) => {
  const facts = useHeightVariable<HTMLDivElement>('--facts');
  const { title, problem, role, result, cover, summary, sections } = study;

  return (
    <main className={`project${next ? '' : ' is-last'}`} aria-labelledby="project-title">
      <div className="case-body">
        <section id="summary">
          <h1 id="project-title">{title}</h1>
          <div className="case-sum">
            <div ref={facts} className="facts">
              <p><span className="label">Problem</span>{problem}</p>
              <p><span className="label">My role</span>{role}</p>
              <p><span className="label">Result</span>{result}</p>
            </div>
          </div>
          <img className="case-cover" {...cover} alt={cover.alt} />
          {summary && <div className="case-intro">{summary}</div>}
        </section>
        {sections.map(part => (
          <section key={part.id} id={part.id} className="case-part">
            <span className="label">{part.label}</span>
            <h2 className={part.isResult ? 'case-result' : undefined}>{part.title}</h2>
            {part.body}
          </section>
        ))}
      </div>
      {next ? (
        <section id="next" className="case-next">
          <h2 className="label">Next case</h2>
          <CaseCard study={next} onOpen={onOpen} />
        </section>
      ) : (
        <section id="write" className="contact">
          <Question />
          <button type="button" className="text-link" onClick={onWrite}>Write to me</button>
        </section>
      )}
    </main>
  );
};
