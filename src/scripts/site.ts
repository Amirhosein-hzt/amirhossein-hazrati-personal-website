const navigation = document.querySelectorAll<HTMLAnchorElement>('.header nav a');
const sections = Array.from(navigation).slice(0, 5)
  .flatMap(link => {
    const section = document.getElementById(link.hash.slice(1));
    return section ? [section] : [];
  });
const header = document.querySelector<HTMLElement>('.header');
const menu = document.querySelector<HTMLDetailsElement>('.mobile-nav');

menu?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  event.preventDefault();
  menu.open = false;
  menu.querySelector('summary')?.focus();
});

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    menu.open = false;
    const target = document.getElementById(link.hash.slice(1));
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  });
});

const desktop = matchMedia('(min-width: 901px)');
desktop.addEventListener('change', () => {
  if (desktop.matches && menu) menu.open = false;
});

let frame = 0;
let active = '';
function updateNavigation() {
  frame = 0;
  const root = document.documentElement;
  const distance = root.scrollHeight - innerHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  root.style.setProperty('--progress', String(progress));

  const threshold = (header?.offsetHeight ?? 0) + 32;
  let next = '';
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) next = section.id;
  }
  if (progress === 1) next = sections.at(-1)?.id ?? next;
  if (next === active) return;
  active = next;
  navigation.forEach((link) => {
    if (link.hash === `#${active}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleNavigation() {
  if (!frame) frame = requestAnimationFrame(updateNavigation);
}

addEventListener('scroll', scheduleNavigation, { passive: true });
addEventListener('resize', scheduleNavigation, { passive: true });
addEventListener('pageshow', scheduleNavigation);
document.addEventListener('toggle', scheduleNavigation, true);
document.fonts.ready.then(scheduleNavigation);
scheduleNavigation();

const motion = matchMedia('(prefers-reduced-motion: reduce)');
let motionLoaded = false;

function loadMotion() {
  if (motionLoaded || motion.matches) return;
  motionLoaded = true;
  void import('./motion').then(({ initMotion }) => initMotion()).catch(() => {
    motionLoaded = false;
  });
}

loadMotion();
motion.addEventListener('change', loadMotion);
