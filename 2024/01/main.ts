import { syncReadFile } from "../utils/utils";

export function firstPuzzleResolver(filePath: string) {
  const lines: string[] = syncReadFile(filePath);

  const firstColumn: number[] = [];
  const secondColumn: number[] = [];

  lines.forEach((line) => {
    const couple = line.split("   ");
    firstColumn.push(parseInt(couple[0]));
    secondColumn.push(parseInt(couple[1]));
  });

  firstColumn.sort();
  secondColumn.sort();

  let result = 0;
  for (let i = 0; i < firstColumn.length; i++) {
    result += Math.abs(firstColumn[i] - secondColumn[i]);
  }

  console.log("first puzzle result: ", result);
}


export function secondPuzzleResolver(filePath: string) {
  const lines: string[] = syncReadFile(filePath);
  const firstColumn: number[] = [];
  const secondColumn: number[] = [];
  lines.forEach((line) => {
    const couple = line.split("   ");
    firstColumn.push(parseInt(couple[0]));
    secondColumn.push(parseInt(couple[1]));
  });

  secondColumn.sort();

  const occurrences: Map<number, number> = new Map();
  secondColumn.forEach((value) => {
    if (occurrences.has(value)) {
      occurrences.set(value, occurrences.get(value)! + 1);
    } else {
      occurrences.set(value, 1);
    }
  });

  let result = 0;
  for (let i = 0; i < firstColumn.length; i++) {
    const value = firstColumn[i];
    if (occurrences.has(value)) {
      result += value * occurrences.get(value)!;
    }
  }
  console.log("second puzzle result: ", result);
}

firstPuzzleResolver("01/input.txt");
secondPuzzleResolver("01/input.txt");
