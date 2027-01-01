import { useEffect, useRef } from 'react';
import './motion.css';

const revealTargets = [
  '[data-reveal]', '.section-heading',
  '.more-work', '.detail-description', '.detail-tabs', '.layer-note',
  '.detail-meta', '.footer-inner',
].join(', ');

const clamp = (value: number) => Math.min(1, Math.max(0, value));


function startMotion(meter: HTMLDivElement) {
  const scenes = document.querySelectorAll<HTMLElement>('[data-scroll-scene], .detail-panel');
  let pendingFrame = 0;

  function paint() {
    pendingFrame = 0;
    const height = window.innerHeight;
    const maxScroll = document.documentElement.scrollHeight - height;
    const progress = maxScroll > 0 ? clamp(window.scrollY / maxScroll) : 0;
    const positions = Array.from(scenes, (scene) => {
      const bounds = scene.getBoundingClientRect();
      return clamp((height - bounds.top) / (height + bounds.height));
    });

    meter.style.transform = `scaleX(${progress})`;
    scenes.forEach((scene, index) => {
      scene.style.setProperty('--scene-progress', positions[index]!.toFixed(4));
    });
  }

  function requestPaint() {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(paint);
  }

  // Batch simultaneous arrivals, but keep long lists from waiting on earlier rows.
  const targets = document.querySelectorAll<HTMLElement>(revealTargets);
  const observer = new IntersectionObserver((entries) => {
    let stagger = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !(target instanceof HTMLElement)) continue;
      observer.unobserve(target);
      target.style.setProperty('--reveal-delay', `${Math.min(stagger++, 4) * 55}ms`);
      target.classList.add('motion-arrival');
    }
  }, { rootMargin: '0px 0px 36px' });
  targets.forEach((target) => observer.observe(target));

  const resizeObserver = new ResizeObserver(requestPaint);
  resizeObserver.observe(document.body);
  scenes.forEach((scene) => resizeObserver.observe(scene));
  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', requestPaint);
  function magnet(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    const button = (event.target as Element).closest<HTMLElement>('.btn');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * .055;
    const dy = (event.clientY - rect.top - rect.height / 2) * .1;
    button.style.translate = event.type === 'pointerout' ? '' : `${dx}px ${dy}px`;
  }
  document.addEventListener('pointermove', magnet);
  document.addEventListener('pointerout', magnet);
  paint();

  return () => {
    document.removeEventListener('pointermove', magnet);
    document.removeEventListener('pointerout', magnet);
    observer.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('scroll', requestPaint);
    window.removeEventListener('resize', requestPaint);
    cancelAnimationFrame(pendingFrame);
    targets.forEach((target) => {
      target.classList.remove('motion-arrival');
      target.style.removeProperty('--reveal-delay');
    });
    scenes.forEach((scene) => scene.style.removeProperty('--scene-progress'));
    meter.style.removeProperty('transform');
  };
}

export function Motion() {
  const meter = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = meter.current;
    if (!line || !window.IntersectionObserver || !window.ResizeObserver) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    function syncPreference() {
      stop?.();
      stop = preference.matches ? undefined : startMotion(line!);
    }
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => {
      preference.removeEventListener('change', syncPreference);
      stop?.();
    };
  }, []);

  return <div ref={meter} aria-hidden="true" className="reading-progress" />;
}
