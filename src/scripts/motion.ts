import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const hero = document.querySelector<HTMLElement>('.hero')!;
  const heroGrid = hero.querySelector<HTMLElement>('.hero-grid')!;
  const rail = document.querySelector<HTMLElement>('.timeline')!;
  const milestones = [...rail.querySelectorAll('li')];
  const engineering = document.querySelector<HTMLElement>('.engineering')!;
  const matrix = engineering.querySelector<HTMLElement>('.decision-slot')!;
  const details = engineering.querySelector<HTMLDetailsElement>('.decision-details')!;

  media.add({
    all: 'all',
    wide: '(min-width: 901px)',
    reduce: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    if (conditions?.reduce) return;

    const wide = Boolean(conditions?.wide);
    function scene(trigger: gsap.DOMTarget, start: string | number, end: string) {
      return gsap.timeline({
        defaults: { ease: 'sine.inOut', duration: 1 },
        scrollTrigger: { trigger, start, end, scrub: wide ? .24 : .18, invalidateOnRefresh: true },
      });
    }

    function measureRail() {
      const length = milestones.at(-1)?.offsetTop ?? 0;
      rail.style.setProperty('--rail-length', `${length}px`);
      milestones.forEach(node => node.style.setProperty('--rail-stop', String(length ? node.offsetTop / length : 0)));
    }
    rail.setAttribute('data-progressive', '');
    measureRail();

    // Keep the first paint at rest. The portrait then travels with the viewport
    // longer than the copy, while its image drifts inside the frame.
    scene(hero, 0, 'bottom 28%')
      .to('.hero-copy', { y: wide ? 23 : 8 }, 0)
      .to('.portrait', {
        y: () => Math.min(wide ? 60 : 16, parseFloat(getComputedStyle(heroGrid).paddingBottom) * .8),
        ease: 'power1.out',
      }, 0)
      .to('.portrait img', { scale: wide ? 1.095 : 1.045, yPercent: wide ? -3.4 : -1.5 }, 0)
      .fromTo('.hero-meta', { '--hero-divider': .1 }, { '--hero-divider': 1, duration: .62 }, .38);

    scene('.profile', 'top bottom', 'top 36%')
      .fromTo('.profile .split > :first-child', { y: wide ? 30 : 14 }, { y: 0 }, 0);

    scene(rail, 'top 85%', 'bottom 53%')
      .fromTo(rail, { '--rail-progress': 0 }, { '--rail-progress': 1, ease: 'none' });

    scene(engineering, 'top 98%', 'top 36%')
      .fromTo(engineering, { '--chapter-progress': .12 }, { '--chapter-progress': 1 }, 0)
      .fromTo('.work-heading', { y: wide ? 32 : 16 }, { y: 0 }, 0);

    const showcase = scene(matrix, 'top 93%', wide ? 'top 36%' : 'bottom 62%');
    showcase.fromTo('.decision', { y: wide ? 37 : 15 }, { y: 0 }, 0);
    matrix.querySelectorAll('.matrix-row').forEach((row, index) => {
      showcase.fromTo(row, { '--connector-progress': 0 }, {
        '--connector-progress': 1, duration: .64,
      }, index * .12);
    });

    let frame = 0;
    let active = true;
    function refresh() {
      if (!active || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        ScrollTrigger.refresh();
      });
    }
    ScrollTrigger.addEventListener('refreshInit', measureRail);
    void document.fonts.ready.then(refresh);
    addEventListener('pageshow', refresh);
    details.addEventListener('toggle', refresh);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      ScrollTrigger.removeEventListener('refreshInit', measureRail);
      rail.removeAttribute('data-progressive');
      rail.style.removeProperty('--rail-length');
      milestones.forEach(node => node.style.removeProperty('--rail-stop'));
      removeEventListener('pageshow', refresh);
      details.removeEventListener('toggle', refresh);
    };
  });

  addEventListener('pagehide', event => {
    if (!event.persisted) media.revert();
  });
}
