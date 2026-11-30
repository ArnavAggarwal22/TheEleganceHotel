import { useState, type ImgHTMLAttributes } from 'react';
import { srcSetFor } from '@/data/hotel';

/** Image with lazy loading, a soft fade-in and a graceful branded fallback. */
/** Responsive by default: Unsplash photos get a srcset so phones download a smaller file. */
const Img = ({
  className = '', alt = '', loading = 'lazy', src, srcSet, sizes, ...rest
}: ImgHTMLAttributes<HTMLImageElement>) => {
  const set = srcSet ?? (src ? srcSetFor(src) : undefined);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-ink-700 via-ink-600 to-gold-dark/60`}
      />
    );
  }

  return (
    <img
      src={src}
      srcSet={set}
      sizes={set ? sizes ?? '(min-width: 1024px) 50vw, 100vw' : undefined}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      {...rest}
    />
  );
};

export default Img;
