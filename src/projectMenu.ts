// Turns the list of projects into a menu: names on the left, one project on the right.
// Without JavaScript this never runs, and every project just shows one after another.

export function setUpProjectMenu(): void {
  const wrapper = document.querySelector<HTMLElement>('.projects');
  const projects = Array.from(
    document.querySelectorAll<HTMLElement>('.project'),
  );
  if (!wrapper || projects.length === 0) return;

  const menu = document.createElement('div');
  menu.className = 'project-menu';
  menu.setAttribute('role', 'tablist');
  menu.setAttribute('aria-label', 'Projects');
  menu.setAttribute('aria-orientation', 'vertical');

  // one button for each project
  const buttons = projects.map((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `${project.id}-tab`;
    button.textContent = project.dataset.name ?? '';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', project.id);
    button.addEventListener('click', () => select(index));

    project.setAttribute('role', 'tabpanel');
    project.setAttribute('aria-labelledby', button.id);

    menu.append(button);
    return button;
  });

  function select(selected: number): void {
    buttons.forEach((button, index) => {
      const isSelected = index === selected;
      button.setAttribute('aria-selected', String(isSelected));
      button.tabIndex = isSelected ? 0 : -1; // Tab only stops on the selected name
      projects[index].classList.toggle('selected', isSelected);
    });
  }

  // the arrow keys move between names
  menu.addEventListener('keydown', (event) => {
    const current = buttons.findIndex(
      (button) => button === document.activeElement,
    );
    let next: number;

    if (event.key === 'ArrowDown') next = current + 1;
    else if (event.key === 'ArrowUp') next = current - 1;
    else return;

    event.preventDefault(); // stop the page scrolling
    next = (next + buttons.length) % buttons.length; // wrap round at each end
    select(next);
    buttons[next].focus();
  });

  select(0);
  wrapper.prepend(menu);
  wrapper.classList.add('has-menu');
}
