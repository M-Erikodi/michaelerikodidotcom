const SHOWN_EACH_SIDE = 2;

// without JavaScript this never runs, and the trips just show one after another
export function setUpTripStack(): void {
  const wrapper = document.querySelector<HTMLElement>('.trips');
  const trips = Array.from(document.querySelectorAll<HTMLElement>('.trip'));
  if (!wrapper || trips.length === 0) return;

  let current = 0;

  function select(selected: number): void {
    // wrap round at each end, so there's always a next one
    current = (selected + trips.length) % trips.length;

    trips.forEach((trip, index) => {
      // how many places to the right of the middle: 0 is the middle one
      let offset = (index - current + trips.length) % trips.length;
      // more than half way round is quicker to reach from the left, so -1 is one to the left
      if (offset > trips.length / 2) offset -= trips.length;

      const distance = Math.abs(offset); // how far from the middle, whichever side
      const isHidden = distance > SHOWN_EACH_SIDE;

      trip.style.setProperty('--offset', String(offset));
      trip.style.setProperty('--distance', String(distance));
      trip.classList.toggle('selected', distance === 0);
      trip.classList.toggle('hidden', isHidden);

      const photo = trip.querySelector<HTMLButtonElement>('.trip-photo');
      if (photo) photo.disabled = isHidden;
    });
  }

  trips.forEach((trip, index) => {
    trip
      .querySelector('.trip-photo')
      ?.addEventListener('click', () => select(index));
  });

  function makeArrow(arrow: string, label: string, step: number): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = arrow;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => select(current + step));
    return button;
  }

  const arrows = document.createElement('div');
  arrows.className = 'trip-arrows';
  arrows.append(
    makeArrow('←', 'Previous trip', -1),
    makeArrow('→', 'Next trip', 1),
  );
  wrapper.after(arrows);

  select(0);
  wrapper.classList.add('stacked');
}
