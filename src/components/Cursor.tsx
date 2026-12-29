import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const SIZE = { dot: 32, text: 100, label: 100, none: 0 };
const TEXT = 'h1, h2, h3, h4, p, a, button, li, blockquote, figcaption';
const SPRING = { stiffness: 800, damping: 40, mass: 0.5 };

type Look = { name: keyof typeof SIZE; label?: string };

function lookFor(target: EventTarget | null): Look {
  if (!(target instanceof Element)) return { name: 'dot' };
  const label = target.closest<HTMLElement>('[data-cursor-label]')?.dataset.cursorLabel;
  if (label) return { name: 'label', label };
  // Typing needs a clear view. Pictures can't be clicked, and the names next to the lines need room.
  if (target.closest('textarea')) return { name: 'none' };
  if (target.closest('img, .lines')) return { name: 'dot' };
  return { name: target.closest(TEXT) ? 'text' : 'dot' };
}

// On a touch screen there is no pointer to follow, so the dot would sit where the last tap was.
const hasMouse = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches && !(navigator.maxTouchPoints > 0);

/**
 * A dot that follows the mouse next to the normal pointer. It grows over text and inverts it.
 * An element with data-cursor-label shows that label in the dot instead.
 */
export const Cursor: React.FC = () => {
  const [enabled] = useState(hasMouse);
  const [shown, setShown] = useState(false);
  const [look, setLook] = useState<Look>({ name: 'dot' });
  const calm = useReducedMotion();

  // Motion values move the dot without re-rendering on every mouse move.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, SPRING);
  const springY = useSpring(mouseY, SPRING);

  useEffect(() => {
    if (!enabled) return;
    const move = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setShown(true);
    };
    const over = (event: MouseEvent) => setLook(lookFor(event.target));
    const leave = () => setShown(false);
    const page = document.documentElement;

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    page.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      page.removeEventListener('mouseleave', leave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = SIZE[look.name];
  return (
    <motion.div
      className="cursor"
      aria-hidden="true"
      data-look={look.name}
      data-shown={shown}
      style={{ pointerEvents: 'none', x: calm ? mouseX : springX, y: calm ? mouseY : springY }}
    >
      <motion.div
        className="cursor-dot"
        initial={false}
        animate={{ width: size, height: size }}
        transition={calm ? { duration: 0 } : undefined}
        style={{ x: '-50%', y: '-50%' }}
      >
        {look.label}
      </motion.div>
    </motion.div>
  );
};
