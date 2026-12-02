import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Reads resources/dayNN/<name>.txt. Exits with a message if the file is missing. */
export function readInput(day: number, name = "input"): string {
  const dir = `day${String(day).padStart(2, "0")}`;
  const path = fileURLToPath(new URL(`../../resources/${dir}/${name}.txt`, import.meta.url));
  if (!existsSync(path)) {
    console.error(`Missing input file: ${path}`);
    process.exit(1);
  }
  return readFileSync(path, "utf8");
}

/** Splits input into lines, dropping the trailing newline. */
export function lines(input: string): string[] {
  return input.replace(/\r?\n$/, "").split(/\r?\n/);
}
