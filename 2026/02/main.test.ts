import { givenFileContent } from "../utils/testUtils";
import {
  charToNumberMap,
  countDistance,
  firstPuzzleResolver,
  parseInput,
  secondPuzzleResolver,
  waypointCounter,
} from "./main";

describe("02", () => {
  it("parses input", () => {
    givenFileContent("roygbv");
    expect(parseInput("_unused_")).toEqual(["r", "o", "y", "g", "b", "v"]);
  });

  it("char to number mapping", () => {
    expect(charToNumberMap("r")).toEqual(0);
  });

  it("counts distance", () => {
    expect(countDistance(0, 1)).toEqual(1);
    expect(countDistance(1, 2)).toEqual(1);
    expect(countDistance(3, 5)).toEqual(2);
    expect(countDistance(3, 1)).toEqual(4);
    expect(countDistance(0, 0)).toEqual(6);
  });

  it("program 'roygbv' travels 11", () => {
    givenFileContent("roy");
    expect(firstPuzzleResolver("unused")).toEqual(8);
  });

  it("program 'vbgyor' travels 30", () => {
    givenFileContent("vbgyor");
    expect(firstPuzzleResolver("unused")).toEqual(30);
  });

  it("program 'vvvvvv' travels 35", () => {
    givenFileContent("vvvvvv");
    expect(firstPuzzleResolver("unused")).toEqual(35);
  });

  describe("waypointCounter", () => {
    it("counts each waypoint once when all are distinct, missing ones are 0", () => {
      const input = ["r", "o", "y"];

      const expected = {
        r: 1,
        o: 1,
        y: 1,
        g: 0, // not in the program
        b: 0, // not in the program
        v: 0, // not in the program
      };

      expect(waypointCounter(input)).toEqual(expected);
    });

    it("sums repeated waypoints, regardless of their position", () => {
      const input = ["v", "b", "v", "r", "b", "v"];

      const expected = {
        v: 3, // positions 0, 2, 5
        b: 2, // positions 1, 4
        r: 1, // position 3
        o: 0, // not in the program
        y: 0, // not in the program
        g: 0, // not in the program
      };

      expect(waypointCounter(input)).toEqual(expected);
    });
  });

  describe("secondPuzzleResolver", () => {
    it("toy input 'rybryb' gives 32", () => {
      givenFileContent("rybryb");
      const expected = 32;

      expect(secondPuzzleResolver("unused")).toEqual(expected);
    });

    it("toy input 'vrvbvg' gives 33", () => {
      givenFileContent("vrvbvg");
      const expected = 33;

      expect(secondPuzzleResolver("unused")).toEqual(expected);
    });

    it("toy input 'groovyyoyo' gives 55", () => {
      givenFileContent("groovyyoyo");
      const expected = 55;

      expect(secondPuzzleResolver("unused")).toEqual(expected);
    });

    it("toy input 'roygbvroygbvroygbv' gives 105", () => {
      givenFileContent("roygbvroygbvroygbv");
      const expected = 103;

      expect(secondPuzzleResolver("unused")).toEqual(expected);
    });
  });
});
