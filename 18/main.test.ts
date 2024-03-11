import { readFileSync } from "fs";
import {
  Direction,
  Point,
  getMove,
  getMoveHexadecimal,
  getPerimeter,
  getPoints,
  getTotalArea,
  shoeLaceFormula,
} from "./main";

const input = ["R 4", "D 4", "L 4", "U 4"];

describe("main", () => {
  it("getPoints", () => {
    const result = getPoints(input, getMove);

    expect(result).toStrictEqual([
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 4 },
      { x: 0, y: 4 },
      { x: 0, y: 0 },
    ]);
  });

  it("shoeLace formula", () => {
    const points: Point[] = getPoints(input, getMove);
    const result = shoeLaceFormula(points);

    expect(result).toBe(16);
  });

  it("perimeter", () => {
    const points: Point[] = getPoints(input, getMove);
    const result = getPerimeter(points);
    expect(result).toBe(16);
  });

  it("total area", () => {
    const points: Point[] = getPoints(input, getMove);
    const result = getTotalArea(points);
    expect(result).toBe(25);
  });

  it("toy input part 1", () => {
    const inputLines = readFileSync("18/input.toy.txt", "utf-8").split("\n");
    const points: Point[] = getPoints(inputLines, getMove);
    const result = getTotalArea(points);
    expect(result).toBe(62);
  });

  it("get move hexadecimal", () => {
    const result = getMoveHexadecimal("R 6 (#70c710)");
    expect(result).toStrictEqual({
      direction: Direction.RIGHT,
      distance: 461937,
    });
  });

  it("toy input part 2", () => {
    const inputLines = readFileSync("18/input.toy.txt", "utf-8").split("\n");
    const points: Point[] = getPoints(inputLines, getMoveHexadecimal);
    const result = getTotalArea(points);
    expect(result).toBe(952408144115);
  });
});
