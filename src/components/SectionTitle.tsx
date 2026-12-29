import { TITLE_MARGIN, useRevealOnView } from '../hooks/useRevealOnView';

/** A section heading that fades in when it comes into view. */
export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { ref, isVisible } = useRevealOnView<HTMLHeadingElement>(TITLE_MARGIN);
  return <h2 ref={ref} className={`reveal${isVisible ? ' is-visible' : ''}`}>{children}</h2>;
};
