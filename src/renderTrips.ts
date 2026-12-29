import type { Trip } from './trips';

export function renderTrip(trip: Trip): string {
  return `
    <article class="trip">
      <div class="trip-text">
        <p class="trip-date">${trip.date}</p>
        <h3>${trip.place}</h3>
        <p>${trip.description}</p>
      </div>
      <img src="${trip.image}" alt="${trip.imageAlt}" width="600" height="600" loading="lazy" />
    </article>
  `;
}