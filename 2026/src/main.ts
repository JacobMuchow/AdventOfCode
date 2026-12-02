import { existsSync } from "node:fs";
import { readInput } from "./utils/input.ts";

const [dayArg, partArg, ...flags] = process.argv.slice(2);
const day = Number(dayArg);
const part = Number(partArg);
const test = flags.includes("--test") || flags.includes("-t");

if (!Number.isInteger(day) || day < 1 || day > 25 || (part !== 1 && part !== 2)) {
  console.error("Usage: node src/main.ts <day 1-25> <part 1|2> [--test]");
  process.exit(1);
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

const input = readInput(day, test);
const start = performance.now();
const answer = await solution(input);
const ms = performance.now() - start;

console.log(`${name}${test ? " (test)" : ""} => ${answer}`);
console.log(`Time taken: ${ms.toFixed(1)}ms`);

