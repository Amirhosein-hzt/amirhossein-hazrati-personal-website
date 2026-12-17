import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.matchMedia();
  const refresh = () => ScrollTrigger.refresh();
  let firstEntry = true;

  context.add({
    desktop: '(min-width: 901px)',
    mobile: '(max-width: 900px)',
    reduce: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    if (conditions?.reduce) {
      firstEntry = false;
      return;
    }

    if (firstEntry && scrollY < 40 && !location.hash) {
      const timeline = gsap.timeline({ defaults: { ease: 'power2.out', clearProps: 'transform,opacity' } });
      timeline
        .from('.hero-copy > *', { y: 15, opacity: .84, stagger: .075, duration: .68 })
        .from('.portrait img', { scale: 1.025, y: 4, duration: .76 }, 0);
    }
    firstEntry = false;

    if (conditions?.desktop) {
      gsap.fromTo('.timeline', { '--rail-progress': .08 }, {
        '--rail-progress': 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 52%', scrub: .55 },
      });
    }

    const entrance = (target: string, trigger: string, stagger = 0) => {
      gsap.from(target, {
        y: 12, stagger, duration: .55, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger, start: 'top 87%', once: true },
      });
    };

    entrance('.work-heading > *', '.work-heading', .07);
    entrance('.matrix-row', '.decision', .085);
    gsap.from('.matrix-row', {
      '--connector-progress': .18, duration: .5, stagger: .085, ease: 'power2.out', clearProps: '--connector-progress',
      scrollTrigger: { trigger: '.decision', start: 'top 83%', once: true },
    });

    document.fonts.ready.then(refresh);
    addEventListener('load', refresh, { once: true });
    addEventListener('pageshow', refresh);
    document.querySelector('.decision-details')?.addEventListener('toggle', refresh);

    return () => {
      removeEventListener('load', refresh);
      removeEventListener('pageshow', refresh);
      document.querySelector('.decision-details')?.removeEventListener('toggle', refresh);
    };
  });

  addEventListener('pagehide', (event) => {
    if (!event.persisted) context.revert();
  });
}
