import { lines as readLines } from "../utils/input.ts";

export function run(input: string): unknown {
  const lines = readLines(input);
  const grid: string[][] = lines.map((line) => line.split(""));
  const gridW = grid[0].length;
  const gridH = grid.length;

  let squareCount = 0;

  // Scan from top-down, right-left for candidates for top-left corner.
  for (let yl = 0; yl < gridH - 1; yl++) {
    for (let xl = 0; xl < gridW - 1; xl++) {
      if (grid[yl][xl] != '#') continue;

      // Now scan candidates for top-right corner. Including rotations
      // means we need to check ever X coord to the right of the TL corner.
      // For Y we look at same, row down. This prevents duplicate counting.
      for (let xr = xl + 1; xr < gridW; xr++) {
        for (let yr = yl; yr < gridH; yr++) {
          if (grid[yr][xr] != '#') continue;

          const dx = xr - xl;
          const dy = yr - yl;

          // Check bottom-right corner.
          const brX = xr - dy;
          const brY = yr + dx;
          if (brX >= gridW || brY >= gridH) continue;
          if (grid[brY][brX] != '#') continue;

          // Check bottom-left corner.
          const blX = xl - dy;
          const blY = yl + dx;
          if (blX >= gridW || blY >= gridH) continue;
          if (grid[blY][blX] != '#') continue;

          squareCount += 1;
        }
      }
    }
  }

  return squareCount;
}
