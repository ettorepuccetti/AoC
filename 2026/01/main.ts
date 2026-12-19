import { syncReadFile } from "../utils/utils";

export function parseInput(filePath: string): number[] {
  return syncReadFile(filePath).map(Number);
}

// check for each input number if it is already in the hash table,
// then increment, otherwise add it with count 1
export function countOccurrences(numbers: number[]): Record<number, number> {
  const occurrencesHashTable: Record<number, number> = {};

  for (const number of numbers) {
    if (occurrencesHashTable[number] !== undefined) {
      occurrencesHashTable[number]++;
    } else {
      occurrencesHashTable[number] = 1;
    }
  }

  return occurrencesHashTable;
}

// sort the hash table by occurrences (values, not keys),
// then get the first three keys of the sorted entries.
export function threeMostCommonNumbers(occurrencesHashTable: Record<number, number>): number[] {
  const sortedEntries = Object.entries(occurrencesHashTable).sort((a, b) => b[1] - a[1]);
  return sortedEntries.slice(0, 3).map(([number, _count]) => Number(number));
}

// sort the hash table by occurrences, ascending order (values, not keys),
// then get the first three keys of the sorted entries.
export function threeLeastCommonNumbers(occurrencesHashTable: Record<number, number>): number[] {
  const sortedEntries = Object.entries(occurrencesHashTable).sort((a, b) => a[1] - b[1]);
  return sortedEntries.slice(0, 3).map(([number, _count]) => Number(number));
}

export function firstPuzzleResolver(filePath: string): number {
  const input = parseInput(filePath);
  const occurrencesHashTable = countOccurrences(input);
  const [first, second, third] = threeMostCommonNumbers(occurrencesHashTable);
  return first * second * third;
}

export function secondPuzzleResolver(filePath: string): number {
  const input = parseInput(filePath);
  const occurrencesHashTable = countOccurrences(input);
  const [first, second, third] = threeLeastCommonNumbers(occurrencesHashTable);
  return first * second * third;
}

console.log("first result: ", firstPuzzleResolver("01/input.txt"));
console.log("second result: ", secondPuzzleResolver("01/input.txt"));
