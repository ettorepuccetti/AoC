import { countOccurrences, threeLeastCommonNumbers, threeMostCommonNumbers } from "./main";

describe("01", () => {
  describe("countOccurrences", () => {
    it("counts each number once when all numbers are distinct", () => {
      const input = [4, 8, 15];

      const expected = {
        4: 1,
        8: 1,
        15: 1,
      };

      expect(countOccurrences(input)).toEqual(expected);
    });

    it("sums repeated numbers, regardless of their position", () => {
      const input = [5, 2, 5, 9, 2, 5];

      const expected = {
        5: 3, // positions 0, 2, 5
        2: 2, // positions 1, 4
        9: 1, // position 3
      };

      expect(countOccurrences(input)).toEqual(expected);
    });
  });

  describe("threeMostCommonNumbers", () => {
    it("returns the keys of the three highest counts, most frequent first", () => {
      const occurrences = {
        10: 1,
        20: 5, // 1st
        30: 3, // 3rd
        40: 4, // 2nd
      };

      const expected = [20, 40, 30];

      expect(threeMostCommonNumbers(occurrences)).toEqual(expected);
    });

    it("orders by count, not by the value of the number", () => {
      const occurrences = {
        1: 7, // 1st
        2: 2,
        3: 6, // 2nd
        99: 1,
        100: 5, // 3rd
      };

      const expected = [1, 3, 100];

      expect(threeMostCommonNumbers(occurrences)).toEqual(expected);
    });
  });

  describe("threeLeastCommonNumbers", () => {
    it("returns the keys of the three lowest counts, least frequent first", () => {
      const occurrences = {
        10: 9,
        20: 1, // 1st
        30: 3, // 3rd
        40: 2, // 2nd
      };

      const expected = [20, 40, 30];

      expect(threeLeastCommonNumbers(occurrences)).toEqual(expected);
    });

    it("orders by count, not by the value of the number", () => {
      const occurrences = {
        1: 7,
        2: 3, // 3rd
        3: 6,
        99: 1, // 1st
        100: 2, // 2nd
      };

      const expected = [99, 100, 2];

      expect(threeLeastCommonNumbers(occurrences)).toEqual(expected);
    });
  });
});
