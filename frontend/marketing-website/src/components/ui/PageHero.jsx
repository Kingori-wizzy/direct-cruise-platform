import { useMemo } from 'react';
import CinematicHero from '../media/CinematicHero';
import { getMedia, getHeroSlides } from '../../data/media.js';

/**
 * Page hero — cinematic sliding images / video plane with brand-aligned overlay.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  videoKey,
  slideSet,
  slides,
  slideInterval = 5500,
  compact = false,
  children,
  align = 'bottom',
}) {
  const media = videoKey ? getMedia(videoKey) : null;
  const slideList = useMemo(() => {
    if (slides?.length) return slides;
    if (slideSet) return getHeroSlides(slideSet);
    return null;
  }, [slides, slideSet]);

  return (
    <CinematicHero
      videoSrc={slideList ? undefined : media?.video}
      poster={image || media?.poster}
      slides={slideList}
      slideInterval={slideInterval}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      compact={compact}
      align={align}
    >
      {children}
    </CinematicHero>
  );
}
