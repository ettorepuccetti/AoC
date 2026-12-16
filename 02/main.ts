import { syncReadFile } from "../utils/utils";

export type IdRange = {
  start: number;
  end: number;
};

export function parseRanges(input: string): IdRange[] {
  return input
    .split(",")
    .map((range) => range.trim())
    .filter((range) => range.length > 0)
    .map((range) => {
      const [start, end] = range.split("-").map(Number);
      return { start, end };
    });
}

export function firstPuzzleResolver(filePath: string): number {
  const input = syncReadFile(filePath).join("");
  parseRanges(input);
  return 0;
}

export function secondPuzzleResolver(filePath: string): number {
  const input = syncReadFile(filePath).join("");
  parseRanges(input);
  return 0;
}
