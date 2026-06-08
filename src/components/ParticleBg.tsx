import { useEffect, useRef } from 'react';

const COLORS = [
  'var(--ai-leaf)',
  'var(--ai-leaf-light)',
  'var(--ai-primary)',
  'var(--ai-primary-light)',
  'var(--ai-sunset)',
  'var(--ai-sky)',
  'var(--ai-brown-light)',
  'rgba(255,255,255,0.6)',
];

export default function ParticleBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 640;
    const count = isMobile ? 10 : 22;

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot';
      const size = Math.random() * 8 + 4;
      dot.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
        animation-duration: ${Math.random() * 12 + 8}s;
        animation-delay: ${Math.random() * 10}s;
      `;
      container.appendChild(dot);
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="particle-bg" />;
}
