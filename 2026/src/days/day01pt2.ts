import { lines } from "../utils/input.ts";

export function run(input: string): unknown {
  const countMap: Map<number, number> = new Map();

  for (const line of lines(input)) {
    if (!line.trim()) continue;
    const id = parseInt(line);
    const count = countMap.get(id) ?? 0;
    countMap.set(id, count + 1);
  }

  // Only had to flip comparator
  const sortedIds = countMap.keys().toArray().toSorted((a, b) => countMap.get(a)! - countMap.get(b)!)

  return sortedIds[0] * sortedIds[1] * sortedIds[2]
}
