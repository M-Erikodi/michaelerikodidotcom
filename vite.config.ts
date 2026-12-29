import { defineConfig } from 'vite';
import { projects } from './src/projects.ts';
import { renderProject } from './src/renderProjects.ts';
import { renderTrip } from './src/renderTrips.ts';
import { trips } from './src/trips.ts';

export default defineConfig({
  plugins: [
    {
      name: 'render-projects',
      transformIndexHtml(html) {
        const cards = projects.map((project) => renderProject(project)).join('');
        const tripCards = trips.map((trip) => renderTrip(trip)).join('');
        return html
          .replace('<!-- projects -->', () => cards)
          .replace('<!-- trips -->', () => tripCards);
      },
    },
  ],
});
