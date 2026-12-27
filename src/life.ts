// Conway's Game of Life, drawn faintly behind the intro.
// A live cell survives with 2 or 3 live neighbours. An empty cell comes alive with exactly 3.

const CELL_SIZE = 22; // pixels
const STEP_TIME = 260; // milliseconds between generations
const START_CHANCE = 0.24; // how likely each cell is to start alive

type Grid = boolean[][]; // grid[row][column]

// the squares a click brings to life, as [rows down, columns across] from the click
const CLICK_PATTERN = [
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 0],
  [1, 0],
];

function randomGrid(rows: number, columns: number): Grid {
  return Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => Math.random() < START_CHANCE),
  );
}

function countNeighbours(grid: Grid, row: number, column: number): number {
  const rows = grid.length;
  const columns = grid[0].length;
  let count = 0;

  for (let r = -1; r <= 1; r++) {
    for (let c = -1; c <= 1; c++) {
      if (r === 0 && c === 0) continue; // don't count the cell itself
      // % makes the edges join up, so the left side meets the right side
      const isAlive =
        grid[(row + r + rows) % rows][(column + c + columns) % columns];
      if (isAlive) count++;
    }
  }
  return count;
}

function nextGeneration(grid: Grid): Grid {
  return grid.map((cells, row) =>
    cells.map((isAlive, column) => {
      const neighbours = countNeighbours(grid, row, column);
      return neighbours === 3 || (isAlive && neighbours === 2);
    }),
  );
}

export function startLife(canvas: HTMLCanvasElement): void {
  const context = canvas.getContext('2d');
  if (!context) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let grid: Grid = [];
  let isOnScreen = true;

  function draw(): void {
    if (!context || grid.length === 0) return;
    const middle = (grid[0].length - 1) / 2;
    // on a phone the text covers the whole width, so keep every square faint
    const extra = canvas.clientWidth < 700 ? 0.09 : 0.33;

    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    context.fillStyle = getComputedStyle(canvas).color; // --accent, set in the CSS

    grid.forEach((cells, row) => {
      cells.forEach((isAlive, column) => {
        if (!isAlive) return;
        // fainter in the middle, so the text stays easy to read
        const distance = Math.abs(column - middle) / middle;
        context.globalAlpha = 0.05 + extra * distance ** 2;
        context.fillRect(
          column * CELL_SIZE + 1,
          row * CELL_SIZE + 1,
          CELL_SIZE - 2,
          CELL_SIZE - 2,
        );
      });
    });
  }

  function resize(): void {
    if (!context) return;
    // use the screen's real pixels, so the squares stay sharp
    const scale = window.devicePixelRatio;
    canvas.width = canvas.clientWidth * scale;
    canvas.height = canvas.clientHeight * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const rows = Math.ceil(canvas.clientHeight / CELL_SIZE);
    const columns = Math.ceil(canvas.clientWidth / CELL_SIZE);
    if (rows !== grid.length || columns !== grid[0]?.length) {
      grid = randomGrid(rows, columns);
    }
    draw();
  }

  function step(): void {
    if (!isOnScreen || document.hidden) return; // don't waste battery

    if (!reduceMotion.matches) {
      grid = nextGeneration(grid);
      const alive = grid.flat().filter(Boolean).length;
      const total = grid.length * grid[0].length;
      if (alive < total * 0.04) {
        grid = randomGrid(grid.length, grid[0].length); // it's died out, so start again
      }
    }
    draw(); // still redraw, so the colour follows the theme
  }

  function addLife(event: MouseEvent): void {
    if (grid.length === 0) return;
    const rows = grid.length;
    const columns = grid[0].length;

    // turn the click's position on screen into a row and column
    const box = canvas.getBoundingClientRect();
    const row = Math.floor((event.clientY - box.top) / CELL_SIZE);
    const column = Math.floor((event.clientX - box.left) / CELL_SIZE);

    for (const [r, c] of CLICK_PATTERN) {
      grid[(row + r + rows) % rows][(column + c + columns) % columns] = true;
    }
    draw(); // show it straight away
  }

  // listen on the whole section, because the text sits in front of the canvas
  canvas.parentElement?.addEventListener('click', addLife);

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
  }).observe(canvas);

  resize();
  setInterval(step, STEP_TIME);
}
