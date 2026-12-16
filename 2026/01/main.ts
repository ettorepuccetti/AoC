import { syncReadFile } from "../utils/utils";

export function parseInput(filePath: string): number[] {
  return syncReadFile(filePath).map(Number);
}

export function firstPuzzleResolver(filePath: string): number {
  const numbers = parseInput(filePath);
  return 0;
}

export function secondPuzzleResolver(filePath: string): number {
  const numbers = parseInput(filePath);
  return 0;
}

console.log("first puzzle result: ", firstPuzzleResolver("01/input.toy.txt"));
// console.log("second puzzle result: ", secondPuzzleResolver("01/input.toy.txt"));
