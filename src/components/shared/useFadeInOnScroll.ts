import React from 'react';

/**
 * Apply [data-reveal] to any element you want to animate; this hook attaches
 * an IntersectionObserver to toggle .is-visible when it enters the viewport.
 */
export function useFadeInOnScroll() {
  React.useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (targets.length === 0) return;

    if (
    typeof window === 'undefined' ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}