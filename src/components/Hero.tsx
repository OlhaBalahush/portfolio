import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { plainClick } from '../links';
import { Typed } from './Typed';

interface HeroProps {
  hasWork: boolean;
  /** Everything has already come in, for example when someone returns from a project. */
  isStill: boolean;
  onGo(id: string): void;
}

export const Hero: React.FC<HeroProps> = ({ hasWork, isStill, onGo }) => {
  // The arrow lags behind the page as it scrolls, and is gone before it reaches the cases.
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 60]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const calm = useReducedMotion();

  return (
    <section id="intro" className={`hero${isStill ? ' is-still' : ''}`}>
      <div className="hero-text">
        <Typed
          as="h1"
          lines={[["Let's connect your ", { em: 'product' }], ['with its ', { em: 'audience' }, '.']]}
        />
        <p>
          I like finding a product's way to people. Sometimes just one point of friction can keep it from
          reaching its audience's heart.
        </p>
      </div>
      {hasWork && (
        <a className="hero-scroll" href="#work" onClick={plainClick(() => onGo('work'))}>
          <motion.span className="hero-arrow" aria-hidden="true" style={calm ? undefined : { y, opacity }}>
            <svg width="38" height="103" viewBox="0 0 38 103" fill="currentColor">
              <path d="M17.2322 101.768C18.2085 102.744 19.7915 102.744 20.7678 101.768L36.6777 85.8579C37.654 84.8816 37.654 83.2986 36.6777 82.3223C35.7014 81.346 34.1184 81.346 33.1421 82.3223L19 96.4645L4.85787 82.3223C3.88156 81.346 2.29864 81.346 1.32233 82.3223C0.346023 83.2986 0.346023 84.8816 1.32233 85.8579L17.2322 101.768ZM16.5 0V100H21.5V0H16.5Z" />
            </svg>
          </motion.span>
          <span className="hero-scroll-text">Scroll to see my latest cases</span>
        </a>
      )}
    </section>
  );
};
