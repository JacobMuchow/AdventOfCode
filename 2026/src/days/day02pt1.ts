import { lines } from "../utils/input.ts";

export function run(input: string): unknown {
  const program = lines(input)[0];

  // My plan is to build a lookup map since there finite number of stable pairs.
  const sequence = "roygbv";
  const stepMap: Record<string, number> = {};

  for (let i = 0; i < sequence.length; i++) {
    for (let j = 1; j < sequence.length + 1; j++) {
      let k = (i + j) % sequence.length;
      stepMap[`${sequence[i]}|${sequence[k]}`] = j;
    }
  }

  console.log("Step map:", stepMap);

  let curColor = "r";
  let stepsTaken = 0;

  for (let i = 0; i < program.length; i++) {
    const ins = program[i];
    stepsTaken += stepMap[`${curColor}|${ins}`];
    curColor = ins;
  }

  return stepsTaken;
}
