import './style.css';
import { startLife } from './life';
import { setUpProjectMenu } from './projectMenu';
import { setUpTripStack } from './tripStack';
import { setUpFadeIn } from './fadeIn';

type Theme = 'light' | 'dark';

const toggle = document.querySelector<HTMLButtonElement>('#theme-toggle');
const root = document.documentElement;  // the <html> tag

function applyTheme(theme: Theme): void {
  root.dataset.theme = theme;
}

// the starting theme is set by the script in index.html
toggle?.addEventListener('click', () => {
  const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);  // remember it for next time
});

setUpProjectMenu();
setUpTripStack();
setUpFadeIn();

const canvas = document.querySelector<HTMLCanvasElement>('#life');
if (canvas) startLife(canvas);
