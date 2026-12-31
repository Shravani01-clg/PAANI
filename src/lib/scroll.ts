type LenisLike = {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  stop: () => void;
  start: () => void;
};

let lenis: LenisLike | null = null;

export function setLenis(instance: LenisLike | null) {
  lenis = instance;
}

export function lockScroll(locked: boolean) {
  if (locked) {
    lenis?.stop();
    document.documentElement.classList.add('is-locked');
  } else {
    lenis?.start();
    document.documentElement.classList.remove('is-locked');
  }
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: reduced ? 0 : 1.35 });
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.35 });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function scrollToY(top: number) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) {
    lenis.scrollTo(top, { duration: reduced ? 0 : 1.1 });
  } else {
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  }
}
