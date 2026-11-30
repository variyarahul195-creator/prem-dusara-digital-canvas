/** Mosaic grid placement per breakpoint, copied from the reference Work page. */
export type Cell = { col: number; row: number };
export type Placement = { sm: Cell; md: Cell; lg: Cell };

export const GRID = { sm: { cols: 3, rows: 6 }, md: { cols: 5, rows: 4 }, lg: { cols: 8, rows: 3 } } as const;

export const workMeta: Record<string, { role: string; place: Placement }> = {
  tarang: { role: "Art Direction", place: { sm: { col: 3, row: 3 }, md: { col: 4, row: 1 }, lg: { col: 3, row: 1 } } },
  aakar: { role: "Creative Direction", place: { sm: { col: 3, row: 1 }, md: { col: 4, row: 2 }, lg: { col: 6, row: 2 } } },
  eddie: { role: "Creative Direction", place: { sm: { col: 3, row: 4 }, md: { col: 3, row: 2 }, lg: { col: 4, row: 1 } } },
  qalamkari: { role: "Brand Identity", place: { sm: { col: 2, row: 6 }, md: { col: 3, row: 3 }, lg: { col: 5, row: 3 } } },
  "la-morte-immortelle": { role: "Creative Direction", place: { sm: { col: 1, row: 1 }, md: { col: 2, row: 1 }, lg: { col: 2, row: 3 } } },
  "major-chord": { role: "Creative Direction", place: { sm: { col: 1, row: 6 }, md: { col: 4, row: 4 }, lg: { col: 7, row: 2 } } },
  "after-hours": { role: "Direction", place: { sm: { col: 2, row: 3 }, md: { col: 5, row: 1 }, lg: { col: 8, row: 2 } } },
  "carolina-herrera": { role: "Campaign", place: { sm: { col: 2, row: 2 }, md: { col: 1, row: 2 }, lg: { col: 1, row: 2 } } },
  himachal: { role: "Documentary", place: { sm: { col: 3, row: 5 }, md: { col: 2, row: 3 }, lg: { col: 5, row: 1 } } },
  "house-of-motife": { role: "Creative Direction", place: { sm: { col: 1, row: 5 }, md: { col: 5, row: 2 }, lg: { col: 6, row: 3 } } },
  "motife-ss26": { role: "Campaign", place: { sm: { col: 1, row: 2 }, md: { col: 1, row: 4 }, lg: { col: 4, row: 3 } } },
  "screen-test": { role: "Direction", place: { sm: { col: 2, row: 4 }, md: { col: 2, row: 4 }, lg: { col: 1, row: 3 } } },
};

function shuffleCells(cols: number, rows: number, n: number, rand: () => number): Cell[] {
  const cells: Cell[] = [];
  for (let r = 1; r <= rows; r++) for (let c = 1; c <= cols; c++) cells.push({ col: c, row: r });
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const a = cells[i]!;
    cells[i] = cells[j]!;
    cells[j] = a;
  }
  return cells.slice(0, n);
}

/** New random, non-overlapping placement for n tiles at every breakpoint. */
export function shufflePlacements(n: number, rand: () => number = Math.random): Placement[] {
  const sm = shuffleCells(GRID.sm.cols, GRID.sm.rows, n, rand);
  const md = shuffleCells(GRID.md.cols, GRID.md.rows, n, rand);
  const lg = shuffleCells(GRID.lg.cols, GRID.lg.rows, n, rand);
  return Array.from({ length: n }, (_, i) => ({ sm: sm[i]!, md: md[i]!, lg: lg[i]! }));
}
