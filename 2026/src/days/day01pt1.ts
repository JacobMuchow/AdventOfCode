import { lines } from "../utils/input.ts";

export function run(input: string): unknown {
  const countMap: Map<number, number> = new Map();

  for (const line of lines(input)) {
    if (!line.trim()) continue;
    const id = parseInt(line);
    const count = countMap.get(id) ?? 0;
    countMap.set(id, count + 1);
  }

  const sortedIds = countMap.keys().toArray().toSorted((a, b) => countMap.get(b)! - countMap.get(a)!)

  return sortedIds[0] * sortedIds[1] * sortedIds[2]
}
