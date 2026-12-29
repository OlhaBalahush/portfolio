import { FocusEvent, ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { contact } from '../content/contact';
import { useHeightVariable } from '../hooks/useHeightVariable';

const line = 'contact me - '.repeat(16);
const INVITATION = 'Share your current struggle with a product';

interface ContactStripProps {
  isOpen: boolean;
  onChange(isOpen: boolean): void;
  /** On a project it only opens with a click. */
  isProject: boolean;
  /** Sits on top of the line and moves up with it. */
  children?: ReactNode;
}

/**
 * The running line at the bottom of every screen. A click opens it, and people can write what they
 * struggle with. On the main page the open line is the last thing on the page: all but its top edge
 * hangs below the screen, so at the end it is simply the bottom.
 */
export const ContactStrip: React.FC<ContactStripProps> = ({ isOpen, onChange, isProject, children }) => {
  const [text, setText] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const strip = useRef<HTMLElement>(null);
  const bar = useRef<HTMLButtonElement>(null);
  // The styles need the exact height to let the panel hang below the screen.
  const panel = useHeightVariable<HTMLDivElement>('--panel');
  const field = useRef<HTMLTextAreaElement>(null);
  const isShown = isOpen || isAtEnd;

  useLayoutEffect(() => {
    const check = () => {
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setIsAtEnd(!isProject && left < panel.current!.offsetHeight - 40);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [isProject, panel]);

  // What can't be seen can't be reached with the keyboard either.
  useLayoutEffect(() => { panel.current!.toggleAttribute('inert', !isShown); }, [isShown, panel]);

  useEffect(() => {
    // With a finger, the keyboard would jump up before people have seen the field.
    if (isOpen && window.matchMedia('(hover: hover)').matches) field.current!.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const press = (event: PointerEvent) => {
      if (!strip.current!.contains(event.target as Node)) onChange(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onChange(false);
      bar.current!.focus({ preventScroll: true });
    };
    window.addEventListener('pointerdown', press);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('keydown', key);
    };
  }, [isOpen, onChange]);

  const leave = ({ relatedTarget, currentTarget }: FocusEvent) => {
    if (isOpen && relatedTarget && !currentTarget.contains(relatedTarget)) onChange(false);
  };

  // LinkedIn has no link that fills in a message, so people paste it themselves.
  const copy = () => {
    const message = text.trim();
    if (!message) return;
    const copyOldWay = () => {
      field.current!.select();
      setIsCopied(document.execCommand('copy'));
    };
    if (!navigator.clipboard) return copyOldWay();
    navigator.clipboard.writeText(message).catch(copyOldWay);
    setIsCopied(true);
  };

  const { email, linkedIn, gitHub, behance } = contact;
  const mail = `mailto:${email}?subject=${encodeURIComponent('My product struggle')}&body=${encodeURIComponent(text.trim())}`;
  return (
    <div className={`bottom${isProject ? ' is-fixed' : ''}${isOpen ? ' is-open' : ''}`}>
      {children}
      <aside
        ref={strip}
        className={`contact-strip${isShown ? ' is-shown' : ''}`}
        aria-label="Quick contact"
        onBlur={leave}
      >
        <button
          ref={bar}
          type="button"
          className="contact-strip-bar"
          aria-label="Contact me"
          aria-expanded={isShown}
          aria-controls="contact-panel"
          data-cursor-label={isShown ? undefined : 'Click here'}
          onClick={() => onChange(isAtEnd || !isOpen)}
        >
          <span>{line}</span>
          <span>{line}</span>
        </button>
        <div ref={panel} id="contact-panel" className="contact-panel">
          <textarea
            ref={field}
            rows={3}
            aria-label={INVITATION}
            placeholder={INVITATION}
            value={text}
            onChange={event => { setText(event.target.value); setIsCopied(false); }}
          />
          <div className="contact-actions">
            {/* Both texts share one place, so the button keeps its size. */}
            <a className="contact-send" href={linkedIn} target="_blank" rel="noopener noreferrer" onClick={copy}>
              <span aria-hidden={isCopied}>Send on LinkedIn</span>
              <span aria-hidden={!isCopied}>Copied, now paste it</span>
            </a>
            {email && <a className="contact-mail" href={mail}>or by email</a>}
          </div>
          <p className="contact-links">
            <a href={gitHub} target="_blank" rel="noopener noreferrer">GitHub</a>
            <span aria-hidden="true">|</span>
            <a href={behance} target="_blank" rel="noopener noreferrer">Behance</a>
          </p>
          <p className="visually-hidden" role="status">
            {isCopied && 'Your text is copied. Paste it on LinkedIn.'}
          </p>
        </div>
      </aside>
    </div>
  );
};
