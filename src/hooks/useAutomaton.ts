// SETTINGS

export const EdgeHandling = {
  WRAP: "Wrap",
  NONE: "None",
} as const;

export type EdgeHandling = (typeof EdgeHandling)[keyof typeof EdgeHandling];

export const LifePresets = {
  CONWAY: {
    minStayLive: 2,
    maxStayLive: 3,
    minComeLive: 3,
    maxComeLive: 3,
  },
};

export type Cell = {
  x: number;
  y: number;
};

// GRID METHODS

export const countAlive = (grid: boolean[][]) => {
  return grid.flat().filter(Boolean).length;
};

export const resizeGrid = (
  grid: boolean[][],
  newX: number,
  newY: number,
): boolean[][] => {
  return Array.from({ length: newY }, (_, y) =>
    Array.from({ length: newX }, (_, x) => grid[y]?.[x] ?? false),
  );
};

export const toggleCell = (grid: boolean[][], x: number, y: number) => {
  if (x < 0 || x >= grid[0].length || y < 0 || y >= grid.length) {
    return grid;
  }

  return grid.map((row, j) =>
    j === y ? row.map((cell, i) => (i === x ? !cell : cell)) : row,
  );
};

export const toggleCells = (grid: boolean[][], cells: Cell[]) => {
  const next = grid.map((row) => [...row]);

  for (const { x, y } of cells) {
    if (y < 0 || y >= next.length || x < 0 || x >= next[y].length) continue;
    next[y][x] = !next[y][x];
  }

  return next;
};

export const countAliveNeighbours = (
  grid: boolean[][],
  edgeHandling: EdgeHandling,
  x: number,
  y: number,
) => {
  const height = grid.length;
  const width = grid[0].length;
  let count = 0;

  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;

      let nx = x + dx;
      let ny = y + dy;

      if (edgeHandling === EdgeHandling.WRAP) {
        nx = (nx + width) % width;
        ny = (ny + height) % height;
      }

      if (grid[ny]?.[nx]) count++;
    }
  }

  return count;
};

export const doGeneration = (
  grid: boolean[][],
  edgeHandling: EdgeHandling,
  minStayLive: number,
  maxStayLive: number,
  minComeLive: number,
  maxComeLive: number,
) => {
  const cellsToToggle: Cell[] = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const n = countAliveNeighbours(grid, edgeHandling, x, y);
      const flips = grid[y][x]
        ? n < minStayLive || n > maxStayLive
        : n >= minComeLive && n <= maxComeLive;

      if (flips) cellsToToggle.push({ x, y });
    }
  }

  return toggleCells(grid, cellsToToggle);
};

// RENDERING METHODS

export const getGridDetails = (
  gridX: number,
  gridY: number,
  canvasWidth: number,
  canvasHeight: number,
) => {
  const cellWidth = Math.min(canvasWidth / gridX, canvasHeight / gridY);

  let beginX: number;
  let beginY: number;

  if (cellWidth * gridX < canvasWidth) {
    beginY = 0;
    beginX = (canvasWidth - cellWidth * gridX) / 2;
  } else {
    beginX = 0;
    beginY = (canvasHeight - cellWidth * gridY) / 2;
  }

  return { cellWidth, beginX, beginY };
};

export const drawGrid = (
  cellWidth: number,
  gridX: number,
  beginX: number,
  gridY: number,
  beginY: number,
  canvas: HTMLCanvasElement,
) => {
  const ctx = canvas.getContext("2d")!;

  // Draw each line
  for (let i = 0; i <= gridX; i++) {
    ctx.beginPath();
    ctx.moveTo(beginX + i * cellWidth, beginY);
    ctx.lineTo(beginX + i * cellWidth, beginY + gridY * cellWidth);
    ctx.stroke();
  }

  for (let i = 0; i <= gridY; i++) {
    ctx.beginPath();
    ctx.moveTo(beginX, beginY + i * cellWidth);
    ctx.lineTo(beginX + gridX * cellWidth, beginY + i * cellWidth);
    ctx.stroke();
  }
};

export const drawCells = (
  cells: boolean[][],
  cellWidth: number,
  gridX: number,
  beginX: number,
  gridY: number,
  beginY: number,
  canvas: HTMLCanvasElement,
) => {
  const ctx = canvas.getContext("2d")!;

  for (let y = 0; y < gridY; y++) {
    for (let x = 0; x < gridX; x++) {
      if (!cells[y][x]) continue;

      ctx.fillRect(
        beginX + x * cellWidth,
        beginY + y * cellWidth,
        cellWidth,
        cellWidth,
      );
    }
  }
};
