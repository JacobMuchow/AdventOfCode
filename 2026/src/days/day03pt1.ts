import { lines as readLines } from "../utils/input.ts";

export function run(input: string): unknown {
  const lines = readLines(input);
  const grid: string[][] = lines.map((line) => line.split(""));

  // Allow us to look up, for a given Y, the other trees in that row (list of X coords).
  // A small optimization compared to iterating over each X coord and checking.
  const yLookup = buildYLookup(grid);
  let squareCount = 0;

  for (let y = 0; y < grid.length; y++) {
    const trees = yLookup.get(y)!;
    for (let i = 0; i < trees.length - 1; i++) {
      const xLeft = trees[i];

      for (let j = i + 1; j < trees.length; j++) {
        const xRight = trees[j];
        const dist = xRight - xLeft;

        if (y + dist >= grid.length) break;

        if (grid[y + dist][xLeft] == "#" && grid[y + dist][xRight] == "#") {
          squareCount += 1;
        }
      }
    }
  }

  return squareCount;
}

function buildYLookup(grid: string[][]): Map<number, number[]> {
  const yLookup: Map<number, number[]> = new Map();

  for (let y = 0; y < grid.length; y++) {
    const xList: number[] = [];
    for (let x = 0; x < grid[0].length; x++) {
      if (grid[y][x] == "#") {
        xList.push(x);
      }
    }
    yLookup.set(y, xList);
  }

  return yLookup;
}
