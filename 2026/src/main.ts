import { existsSync } from "node:fs";
import { readInput } from "./utils/input.ts";

const usage = "Usage: just run <day 1-25> <part 1|2> [--test | --test2 | ...]";

const [dayArg, partArg, ...flags] = process.argv.slice(2);
const day = Number(dayArg);
const part = Number(partArg);

if (!Number.isInteger(day) || day < 1 || day > 25 || (part !== 1 && part !== 2)) {
  console.error(usage);
  process.exit(1);
}

// --test -> test.txt, --test2 -> test2.txt, no flag -> input.txt
let inputName = "input";
for (const flag of flags) {
  const match = /^--?t(?:est)?(\d*)$/.exec(flag);
  if (!match) {
    console.error(`Unknown option: ${flag}\n${usage}`);
    process.exit(1);
  }
  inputName = `test${match[1]}`;
}

const name = `day${String(day).padStart(2, "0")}pt${part}`;
const file = new URL(`./days/${name}.ts`, import.meta.url);

if (!existsSync(file)) {
  console.error(`No solution file yet: src/days/${name}.ts`);
  process.exit(1);
}

const solution: unknown = (await import(file.href)).run;
if (typeof solution !== "function") {
  console.error(`src/days/${name}.ts must export: run(input: string)`);
  process.exit(1);
}

const input = readInput(day, inputName);
const start = performance.now();
const answer = await solution(input);
const ms = performance.now() - start;

console.log(`${name} (${inputName}) => ${answer}`);
console.log(`Time taken: ${ms.toFixed(1)}ms`);
