import { assert } from "console";
import { readFileSync } from "fs";

export enum Direction {
  RIGHT,
  DOWN,
  LEFT,
  UP,
}

export interface Point {
  x: number;
  y: number;
}

export interface Move {
  direction: Direction;
  distance: number;
}

export function getDirection(inputLine: string): Direction {
  switch (inputLine) {
    case "U":
      return Direction.UP;
    case "D":
      return Direction.DOWN;
    case "L":
      return Direction.LEFT;
    case "R":
      return Direction.RIGHT;
  }
  throw new Error("Invalid direction");
}

export function getDirectionFromInt(input: string): Direction {
  switch (input) {
    case "0":
      return Direction.RIGHT;
    case "1":
      return Direction.DOWN;
    case "2":
      return Direction.LEFT;
    case "3":
      return Direction.UP;
  }
  throw new Error("Invalid direction");
}

export function getMove(inputLine: string): Move {
  const direction = getDirection(inputLine.split(" ")[0]);
  const distance = parseInt(inputLine.split(" ")[1]);
  return { direction, distance };
}

export function getNewPointCoordinate(startingPoint: Point, move: Move): Point {
  const newPoint: Point = { x: startingPoint.x, y: startingPoint.y };

  switch (move.direction) {
    case Direction.UP:
      newPoint.y -= move.distance;
      break;
    case Direction.DOWN:
      newPoint.y += move.distance;
      break;
    case Direction.LEFT:
      newPoint.x -= move.distance;
      break;
    case Direction.RIGHT:
      newPoint.x += move.distance;
      break;
  }

  return newPoint;
}

export function getPoints(
  inputLines: string[],
  getMoveStrategy: (line: string) => Move
): Point[] {
  const result: Point[] = [];

  const startingPoint: Point = { x: 0, y: 0 };
  result.push(startingPoint);

  for (let inputLine of inputLines) {
    const move = getMoveStrategy(inputLine);
    const lastPoint = result.at(-1);
    if (!lastPoint) throw new Error("No last point");
    const newPoint = getNewPointCoordinate(lastPoint, move);
    result.push(newPoint);
  }

  return result;
}

export function shoeLaceFormula(points: Point[]): number {
  let result = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const point = points[i];
    const nextPoint = points[i + 1];
    result += point.x * nextPoint.y - nextPoint.x * point.y;
  }
  return Math.abs(result) / 2;
}

export function getPerimeter(points: Point[]): number {
  let result = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const point = points[i];
    const nextPoint = points[i + 1];
    result += Math.abs(point.x - nextPoint.x) + Math.abs(point.y - nextPoint.y);
  }
  return result;
}

export function getTotalArea(points: Point[]) {
  return shoeLaceFormula(points) + Math.floor(getPerimeter(points) / 2) + 1;
}

function firstResolver() {
  const inputLines = readFileSync("18/input.txt", "utf-8")
    .split("\n")
    .filter((line) => line.length > 0);
  const points: Point[] = getPoints(inputLines, getMove);
  const result = getTotalArea(points);
  console.log("First puzzle: ", result);
}

function secondResolver() {
  const inputLines = readFileSync("18/input.txt", "utf-8")
    .split("\n")
    .filter((line) => line.length > 0);
  const points: Point[] = getPoints(inputLines, getMoveHexadecimal);
  const result = getTotalArea(points);
  console.log("Second puzzle: ", result);
}

export function getMoveHexadecimal(inputLine: string): Move {
  const hexadecimalString = (inputLine.split(" ")[2]).substring(2, 8);
  const direction = getDirectionFromInt(hexadecimalString[5]);
  const distance = parseInt(hexadecimalString.substring(0, 5), 16);
  return { direction, distance };
}

firstResolver();
secondResolver();