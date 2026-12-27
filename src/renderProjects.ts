import type { Project } from './projects';

export function renderProject(project: Project): string {
  const tech = project.tech.join(', ');

  // one <p> per paragraph
  const description = project.description
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join('');

  // these might not be there, so use an empty string if they're missing
  const learned = project.learned
    ? `<p><strong>What I learned:</strong> ${project.learned}</p>`
    : '';

  const liveLink = project.liveUrl
    ? `<a href="${project.liveUrl}">Live site</a>`
    : '';

  const githubLink = project.githubUrl
    ? `<a href="${project.githubUrl}">GitHub</a>`
    : '';

  return `
    <article>
      <h3>${project.title}</h3>
      <p>Built with: ${tech}</p>
      ${description}
      ${learned}
      ${liveLink}
      ${githubLink}
    </article>
  `;
}
