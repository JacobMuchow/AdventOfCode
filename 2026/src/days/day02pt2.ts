import { lines } from "../utils/input.ts";

export function run(input: string): unknown {
  const program = lines(input)[0].split("");

  // My plan is to build a lookup map since there finite number of stable pairs.
  const sequence = "roygbv";
  const stepMap: Record<string, number> = {};
  for (let i = 0; i < sequence.length; i++) {
    for (let j = 1; j < sequence.length + 1; j++) {
      let k = (i + j) % sequence.length;
      stepMap[`${sequence[i]}|${sequence[k]}`] = j;
    }
  }

  // More efficient to get count of each letter likely, then multiple by value.
  // But sort works quickly enough (0.3ms).
  const valMap: Record<string, number> = {
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
    r: 6,
  };

  program.sort((a, b) => valMap[b] - valMap[a]);

  let curColor = "r";
  let stepsTaken = 0;

  for (let i = 0; i < program.length; i++) {
    const ins = program[i];
    stepsTaken += stepMap[`${curColor}|${ins}`];
    curColor = ins;
  }

  return stepsTaken;
}
