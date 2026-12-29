import type { Trip } from './trips';

export function renderTrip(trip: Trip): string {
  // the photo is a button, so you can click it to bring it to the middle
  return `
    <article class="trip">
      <button class="trip-photo" type="button">
        <img src="${trip.image}" alt="${trip.imageAlt}" width="600" height="600" loading="lazy" />
      </button>
      <div class="trip-text">
        <p>${trip.description}</p>
        <p class="trip-date">${trip.date}</p>
        <h3>${trip.place}</h3>
      </div>
    </article>
  `;
}
