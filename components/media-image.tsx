'use client';

import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

// Keep the original img element and picture sources, so sizing and art direction stay intact.
export function MediaImage({ src, srcSet, alt, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const image = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'cached' | 'error'>('loading');
  useEffect(() => {
    const node = image.current;
    setState(node?.complete && node.currentSrc ? node.naturalWidth > 0 ? 'cached' : 'error' : 'loading');
  }, [src, srcSet]);
  // eslint-disable-next-line @next/next/no-img-element -- This wrapper preserves authored picture sources and tracks native image loading.
  return <img {...props} alt={alt} ref={image} src={src} srcSet={srcSet} data-media-state={state} aria-busy={alt ? state === 'loading' : undefined}
    onLoad={event => { setState(value => value === 'cached' ? 'cached' : 'ready'); onLoad?.(event); }}
    onError={event => { setState('error'); onError?.(event); }}/>;
}
