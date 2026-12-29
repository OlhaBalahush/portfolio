import { CaseStudy } from '../cases/types';
import { caseAddress } from '../hooks/usePages';
import { useRevealOnView } from '../hooks/useRevealOnView';
import { plainClick } from '../links';

interface CaseCardProps {
  study: CaseStudy;
  id?: string;
  onOpen(study: CaseStudy): void;
}

export const CaseCard: React.FC<CaseCardProps> = ({ study, id, onOpen }) => {
  const { ref, isVisible } = useRevealOnView<HTMLElement>();
  const { title, description, cover } = study;

  return (
    <article ref={ref} id={id} className={`card reveal${isVisible ? ' is-visible' : ''}`}>
      <div className="card-image"><img {...cover} alt={cover.alt} /></div>
      <div className="card-text">
        <h3>{title}</h3>
        <p>{description}</p>
        <a
          className="text-link"
          href={caseAddress(study)}
          aria-label={`Read the case: ${title}`}
          onClick={plainClick(() => onOpen(study))}
        >
          Read the case →
        </a>
      </div>
    </article>
  );
};
