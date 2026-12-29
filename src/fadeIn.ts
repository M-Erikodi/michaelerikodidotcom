// fades each section in the first time you scroll to it.
// without JavaScript this never runs, so everything just shows as normal.
export function setUpFadeIn(): void {
  const items = document.querySelectorAll<HTMLElement>(
    '.content > section, .contact > *',
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('shown');
        observer.unobserve(entry.target); // only do it once
      });
    },
    { rootMargin: '0px 0px -15% 0px' }, // wait until it's a little way up the screen
  );

  items.forEach((item) => {
    item.classList.add('fade-in');
    observer.observe(item);
  });
}
