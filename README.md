# Advent of Code

My Advent of Code solutions, one folder per year.

- [2022](2022/) (Java, Maven)
- [2023](2023/)
- [2024](2024/)
- [2025](2025/)
- [2026](2026/)

## TypeScript years

From 2023 on, each year is a package of a pnpm workspace. Dependencies (TypeScript, Jest, ts-jest, tsx), `tsconfig.base.json`, Prettier and VS Code settings live once at the repo root.

```sh
pnpm install            # once, at the root
pnpm test               # tests of every year
cd 2025 && pnpm test    # tests of one year
cd 2025 && pnpm test -- 01   # tests of one day
```

Solutions read inputs with paths relative to the year folder (e.g. `"01/input.txt"`), so run them from there. The VS Code launch configurations ("tsx: current file", "Jest: current file") already set that working directory.

### Adding a new year

Create the folder with these two files, then run `pnpm install` at the root:

`20XX/package.json`

```json
{
  "name": "aoc-20XX",
  "private": true,
  "type": "module",
  "scripts": { "test": "jest" },
  "jest": { "preset": "ts-jest", "testEnvironment": "node", "passWithNoTests": true }
}
```

`20XX/tsconfig.json`

```json
{ "extends": "../tsconfig.base.json" }
```

Copy `utils/` from the previous year if you want the helpers.
