import { lines as readLines } from "../utils/input.ts";

export function run(input: string): unknown {
  const lines = readLines(input);
  const barcode = lines.join("");

  // Same answer as before. Already efficient enough (~20ms).
  // Just needed to change how we parse, then test one line.
  const cost = findShortestInsLength(barcode);
  return cost;
}

function findShortestInsLength(line: string): number {
  const uniqueChars: Set<string> = new Set();
  for (const char of line) {
    if (char == "?") continue;
    uniqueChars.add(char);
  }

  // smallest theoretical instruction len is count of unique chars.
  // we need to try options made up of the display chars, then increase size and try more.
  let insSize = uniqueChars.size;

  // If only 0 or 1 shown, answer is easy.
  if (insSize <= 1) return 1;

  sizeLoop: while (insSize <= line.length) {
    // Begin to fill in what the ins list could look like by
    // matchins chars from the line to their corresponding index.
    // As we iterate, if any char was already set at that index
    // and doesn't match => it means this ins size is not possible.
    let requiredBase = ".".repeat(insSize).split("");
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === "?") continue;
      let j = i % insSize;
      if (requiredBase[j] !== '.' && requiredBase[j] !== c) {
        insSize += 1;
        continue sizeLoop;
      }
      requiredBase[j] = c;
    }

    // Theoretically all the empty slots can be filled with any char, 
    // so if we got here, we found a match.
    return insSize;
  }

  throw new Error("No answer found for line: " + line)
}