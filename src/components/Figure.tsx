import { Img } from '../cases/types';
import { useRevealOnView } from '../hooks/useRevealOnView';

interface FigureProps extends Img {
  caption?: string;
}

/** The caption comes first, so people know what to look for in the picture. */
export const Figure: React.FC<FigureProps> = ({ src, alt, width, height, caption }) => {
  const { ref, isVisible } = useRevealOnView<HTMLElement>();
  return (
    <figure ref={ref} className={`figure reveal${isVisible ? ' is-visible' : ''}`}>
      {caption && <figcaption>{caption}</figcaption>}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
    </figure>
  );
};
