import { defineConfig } from 'vite';
import { projects } from './src/projects.ts';
import { renderProject } from './src/renderProjects.ts';

export default defineConfig({
  plugins: [
    {
      name: 'render-projects',
      transformIndexHtml(html) {
        const cards = projects.map((project) => renderProject(project)).join('');
        return html.replace('<!-- projects -->', () => cards);
      },
    },
  ],
});
