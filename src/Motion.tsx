import { useEffect, useRef } from 'react';
import './motion.css';

const revealTargets = [
  '[data-reveal]', '.section-heading', '.project-card', '.project-grid-card',
  '.more-work', '.detail-description', '.detail-tabs', '.layer-note',
  '.detail-meta', '.footer-inner',
].join(', ');

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Draw the links between the moving sheets in the illustration’s own coordinate space.
function connectHero(art: HTMLElement) {
  const path = art.querySelector<SVGPathElement>('.hero-connector path');
  const points = art.querySelectorAll<SVGCircleElement>('.hero-connector circle');
  const origins = Array.from(points, (point) => [point.cx.baseVal.value, point.cy.baseVal.value] as const);
  const panes = ['browser', 'logic', 'data'].map((name) =>
    art.querySelector<SVGGElement>(`.hero-pane-${name}`),
  );
  if (!path || origins.length !== 3 || panes.some((pane) => !pane)) return;

  function position(index: number, xOffset: number, yOffset: number) {
    const [x, y] = origins[index]!;
    const move = `translate(${xOffset} ${yOffset})`;
    panes[index]!.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    points[index]!.setAttribute('transform', move);
    return [x + xOffset, y + yOffset] as const;
  }

  return (progress: number) => {
    const [x, y] = position(0, -68 * progress, -22 * progress);
    const [middleX, middleY] = position(1, -22 * progress, 19 * progress);
    const [bottomX, bottomY] = position(2, 17 * progress, 10 * progress);
    const spine = 678;
    path.setAttribute('d', `M${x} ${y}H${spine}V${bottomY}H${bottomX}M${spine} ${middleY}H${middleX}`);
  };
}

function startMotion(meter: HTMLDivElement) {
  const hero = document.querySelector<HTMLElement>('.hero-art');
  const drawHero = hero && connectHero(hero);
  const scenes = document.querySelectorAll<HTMLElement>('[data-scroll-scene], .detail-panel');
  let pendingFrame = 0;

  function paint() {
    pendingFrame = 0;
    const height = window.innerHeight;
    const maxScroll = document.documentElement.scrollHeight - height;
    const progress = maxScroll > 0 ? clamp(window.scrollY / maxScroll) : 0;
    const heroBounds = hero?.getBoundingClientRect();
    const positions = Array.from(scenes, (scene) => {
      const bounds = scene.getBoundingClientRect();
      return clamp((height - bounds.top) / (height + bounds.height));
    });

    meter.style.transform = `scaleX(${progress})`;
    if (drawHero && heroBounds && heroBounds.bottom > 0 && heroBounds.height > 0) {
      drawHero(clamp(-heroBounds.top / heroBounds.height));
    }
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
  paint();

  return () => {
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
    drawHero?.(0);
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
