import type { Project } from './projects';

export function renderProject(project: Project): string {
  const tech = project.tech.map((name) => `<li>${name}</li>`).join('');

  // one <p> per paragraph
  const description = project.description
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join('');

    const image = project.image
    ? `<img src="${project.image}" alt='${project.imageAlt}' loading="lazy" />`
    : '';

  // these might not be there, so use an empty string if they're missing
  const learned = project.learned
    ? `<h4>What I learned</h4><p>${project.learned}</p>`
    : '';

  const liveLink = project.liveUrl
    ? `<a class="button" href="${project.liveUrl}">Live site</a>`
    : '';

  const githubLink = project.githubUrl
    ? `<a class="button" href="${project.githubUrl}">View on GitHub</a>`
    : '';

  const links =
    liveLink || githubLink
      ? `<div class="buttons">${liveLink}${githubLink}</div>`
      : '';

  // data-name is what projectMenu.ts shows in the menu
  return `
    <article class="project" id="project-${project.id}" data-name="${project.menuName ?? project.title}">
      <h3>${project.title}</h3>
      <ul class="chips">${tech}</ul>
      ${description}
      ${image}
      ${learned}
      ${links}
    </article>
  `;
}
