import { useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';

export default function useReveal({
  threshold = 0.12,
  rootMargin = '0px 0px -8% 0px',
} = {}) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const supportsObserver =
    typeof window !== 'undefined' && 'IntersectionObserver' in window;
  const [isVisible, setIsVisible] = useState(
    () => prefersReducedMotion || !supportsObserver,
  );

  useEffect(() => {
    if (prefersReducedMotion || !supportsObserver) {
      setIsVisible(true);
      return undefined;
    }

    if (isVisible) {
      return undefined;
    }

    const element = ref.current;

    if (!element) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible, prefersReducedMotion, rootMargin, supportsObserver, threshold]);

  const shouldAnimate = supportsObserver && !prefersReducedMotion;

  return {
    className: shouldAnimate
      ? `reveal${isVisible ? ' is-visible' : ''}`
      : '',
    ref,
  };
}
