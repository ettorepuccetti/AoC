import { mod, syncReadFile } from "../utils/utils";

const NUMBER_OF_WAYPOINTS: number = 6;

export function parseInput(filePath: string): string[] {
  const string = syncReadFile(filePath)[0];
  return string.split("");
}

export function countDistance(start: number, end: number): number {
  let result = mod(end - start, NUMBER_OF_WAYPOINTS);
  return result === 0 ? NUMBER_OF_WAYPOINTS : result;
}

export function charToNumberMap(char: string): number {
  switch (char) {
    case "r":
      return 0;
    case "o":
      return 1;
    case "y":
      return 2;
    case "g":
      return 3;
    case "b":
      return 4;
    case "v":
      return 5;
  }
  throw new Error(`Invalid character: ${char}`);
}

export function waypointCounter(input: string[]): Record<string, number> {
  const result: Record<string, number> = {};

  // initialize all waypoints to 0
  for (let char of ["r", "o", "y", "g", "b", "v"]) {
    result[char] = 0;
  }
  for (let char of input) {
    result[char]++;
  }
  return result;
}

export function fromWaypointCounterToMaxDistance(counter: Record<string, number>): number {
  return (
    counter["r"] * NUMBER_OF_WAYPOINTS +
    (counter["v"] * NUMBER_OF_WAYPOINTS - 1) +
    (counter["b"] * NUMBER_OF_WAYPOINTS - 1) +
    (counter["g"] * NUMBER_OF_WAYPOINTS - 1) +
    (counter["y"] * NUMBER_OF_WAYPOINTS - 1) +
    (counter["o"] * NUMBER_OF_WAYPOINTS - 1)
  );
}

export function buildStringFromWaypointCounter(counter: Record<string, number>): string {
  let result = "";
  // the order I want is: r,v,b,g,y,o
  for (let char of ["r", "v", "b", "g", "y", "o"]) {
    result += char.repeat(counter[char]);
  }
  return result;
}

export function firstPuzzleResolver(filePath: string): number {
  const input: string[] = parseInput(filePath);
  return countDistanceGivenSequence(input);
}

export function countDistanceGivenSequence(input: string[]): number {
  let result = 0;
  let startingNumber = 0;
  for (let char of input) {
    const number = charToNumberMap(char);
    result += countDistance(startingNumber, number);
    startingNumber = number;
  }
  return result;
}

export function secondPuzzleResolver(filePath: string): number {
  const input = parseInput(filePath);
  const counter = waypointCounter(input);
  const string = buildStringFromWaypointCounter(counter);
  const result = countDistanceGivenSequence(string.split(""));
  return result;
}

console.log("first result: ", firstPuzzleResolver("02/input.txt"));
console.log("second result: ", secondPuzzleResolver("02/input.txt"));
