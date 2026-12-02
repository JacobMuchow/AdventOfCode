# Advent of Code 2026 — TypeScript

Node 24 runs `.ts` files directly, so there is no build step.

## Run a solution

```sh
just run <day 1-25> <part 1|2> [--test | --test2 | ...]
```

Examples:

```sh
just run 1 1          # resources/day01/input.txt
just run 1 1 --test   # resources/day01/test.txt
just run 1 1 --test3  # resources/day01/test3.txt
```

`-t` and `-t3` are short forms. Any other option is an error, so a typo
never silently runs the real input.

Run it from `2026/` or any folder below it. `just --list` shows every recipe.

Without `just`, the plain command is the same thing:

```sh
node src/main.ts 1 1 --test
```

## Add a day

1. Copy `src/days/day01pt1.ts` to `src/days/dayNNptN.ts` (two digits, e.g. `day07pt2.ts`).
2. Export `run(input: string)` and return the answer. `run` may be async.
3. Put the puzzle input in `resources/dayNN/input.txt` and the sample in `resources/dayNN/test.txt`.

`input.txt` is already git-ignored by the repo root `.gitignore`.

## Type check

```sh
npm install   # once
just typecheck
```
