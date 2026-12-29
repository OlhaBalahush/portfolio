import { RefObject } from 'react';
import { Stop } from '../navigation';

interface NextButtonProps {
  /** null at the end of the page: the button goes back to the top. */
  next: Stop | null;
  isOpen: boolean;
  isHidden: boolean;
  /** Gets --progress, which draws the ring. */
  ring: RefObject<HTMLButtonElement>;
  onClick(): void;
}

/** The round button. Its ring shows how much is read, and at the end of a section it says what comes next. */
export const NextButton: React.FC<NextButtonProps> = ({ next, isOpen, isHidden, ring, onClick }) => {
  const state = `${isHidden ? ' is-hidden' : ''}${isOpen ? ' is-open' : ''}${next ? '' : ' is-end'}`;
  return (
    <button ref={ring} type="button" className={`next-button${state}`} onClick={onClick}>
      <i>
        <svg
          viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        >
          <path d="M12 4v16M5 13l7 7 7-7" />
        </svg>
      </i>
      <span>{!next ? 'Back to top' : next.name === 'Next case' ? next.name : `Next: ${next.name}`}</span>
    </button>
  );
};
