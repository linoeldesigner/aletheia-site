'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Re-scan on every route change so newly rendered .rev elements get revealed.
    // A tiny delay lets the new page's DOM paint before we observe it.
    const scan = () => {
      document.querySelectorAll('.rev:not(.vis)').forEach((el) => observer.observe(el));
    };
    const t = setTimeout(scan, 50);
    scan();

    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
