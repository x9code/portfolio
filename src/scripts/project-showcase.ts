const rotationDelay = 6500;

export function mountProjectShowcase(carousel: HTMLElement) {
  const tablist = carousel.querySelector<HTMLElement>('[data-showcase-tabs]');
  const slides = carousel.querySelector<HTMLElement>('[data-showcase-slides]');
  const rotation = carousel.querySelector<HTMLButtonElement>('[data-rotation]');
  const rotationLabel = rotation?.querySelector<HTMLElement>('[data-rotation-label]');
  const rotationIcon = rotation?.querySelector<HTMLElement>('[data-rotation-icon]');
  const tabs = Array.from(tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []);
  if (!tablist || !slides || !rotation || !rotationLabel || !rotationIcon || tabs.length < 2) return;

  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
  if (panels.some((panel) => !panel || !slides.contains(panel))) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let rotating = !motion.matches;
  let hovered = false;
  let onScreen = false;
  let timer: number | undefined;
  let pointerRotation: boolean | undefined;

  function select(index: number) {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, position) => {
      const selected = position === current;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = panels[position];
      if (panel) {
        panel.inert = !selected;
        panel.setAttribute('aria-hidden', String(!selected));
      }
    });
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!rotating || hovered || !onScreen || document.hidden) return;
    timer = window.setTimeout(() => {
      select(current + 1);
      schedule();
    }, rotationDelay);
  }

  const setRotation = (enabled: boolean) => {
    rotating = enabled;
    rotationLabel.textContent = enabled ? 'Pause' : 'Play';
    rotationIcon.textContent = enabled ? 'Ⅱ' : '▶';
    rotation.setAttribute('aria-label', enabled ? 'Pause project rotation' : 'Play project rotation');
    slides.setAttribute('aria-live', enabled ? 'off' : 'polite');
    schedule();
  };

  tabs.forEach((tab, index) => {
    panels[index]?.setAttribute('aria-labelledby', tab.id);
    panels[index]?.removeAttribute('aria-label');
    tab.addEventListener('click', () => {
      setRotation(false);
      select(index);
    });
  });

  tablist.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;

    const destinations: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    setRotation(false);
    select(destinations[event.key]);
    tabs[current].focus();
  });

  carousel.addEventListener('focusin', () => setRotation(false));
  carousel.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') {
      hovered = true;
      schedule();
    }
  });
  carousel.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });

  rotation.addEventListener('pointerdown', () => {
    // Focus can stop rotation before the pointer click reaches this button.
    pointerRotation = !rotating;
  });
  rotation.addEventListener('pointercancel', () => { pointerRotation = undefined; });
  rotation.addEventListener('click', (event) => {
    setRotation(event.detail > 0 ? pointerRotation ?? !rotating : !rotating);
    pointerRotation = undefined;
  });
  motion.addEventListener('change', (event) => {
    if (event.matches) setRotation(false);
  });
  document.addEventListener('visibilitychange', schedule);

  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.intersectionRatio >= 0.25;
    schedule();
  }, { threshold: 0.25 });
  observer.observe(carousel);

  carousel.querySelector<HTMLElement>('[data-showcase-fallback]')?.setAttribute('hidden', '');
  rotation.hidden = false;
  tablist.hidden = false;
  setRotation(rotating);
}
