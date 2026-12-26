import {
  isARotatedSquareOfTrees,
  isASquareOfTrees,
  iterateMatrixLookingForAdiacentTrees,
  iterateMatrixLookingForRotatedSquares,
} from "./main";

const toMatrix = (lines: string[]) => lines.map((line) => line.split(""));

const TOY_MATRIX = toMatrix([
  "#.#.#", // row 0
  ".....", // row 1
  "#.#.#", // row 2
  ".....", // row 3
  "#.#.#", // row 4
]);

describe("03", () => {
  describe("isASquareOfTrees", () => {
    it("from (0,0) with length 2: trees at (0,2), (2,0) and (2,2), so true", () => {
      expect(isASquareOfTrees(TOY_MATRIX, 0, 0, 2)).toEqual(true);
    });

    it("from (0,0) with length 3: (0,3), (3,0) and (3,3) are all empty, so false", () => {
      expect(isASquareOfTrees(TOY_MATRIX, 0, 0, 3)).toEqual(false);
    });
  });

  describe("iterateMatrixLookingForAdiacentTrees", () => {
    describe("maps with one square", () => {
      it("corners of the whole map", () => {
        const matrix = toMatrix([
          "#...#", // row 0
          ".....", // row 1
          ".....", // row 2
          ".....", // row 3
          "#...#", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(1);
      });

      it("square not starting at (0,0)", () => {
        const matrix = toMatrix([
          ".#..#", // row 0
          ".....", // row 1
          ".....", // row 2
          ".#..#", // row 3
          ".....", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(1);
      });

      it("smallest square, length 1", () => {
        const matrix = toMatrix([
          ".....", // row 0
          ".....", // row 1
          ".##..", // row 2
          ".##..", // row 3
          ".....", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(1);
      });

      it("many trees, but only one square", () => {
        const matrix = toMatrix([
          "#.###", // row 0
          ".##.#", // row 1
          "##.##", // row 2
          ".#.#.", // row 3
          ".##.#", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(1);
      });
    });

    describe("maps with two squares", () => {
      it("4x4 map: one large and one small square", () => {
        const matrix = toMatrix([
          "#..#", // row 0
          ".##.", // row 1
          ".##.", // row 2
          "#..#", // row 3
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(2);
      });

      it("5x5 map", () => {
        const matrix = toMatrix([
          "#...#", // row 0
          ".....", // row 1
          "..#.#", // row 2
          ".....", // row 3
          "#.#.#", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(2);
      });

      it("7x7 map", () => {
        const matrix = toMatrix([
          "#...#..", // row 0
          ".......", // row 1
          "..#...#", // row 2
          ".......", // row 3
          "#...#..", // row 4
          ".......", // row 5
          "..#...#", // row 6
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(2);
      });

      it("5x5 map with adjacent trees", () => {
        const matrix = toMatrix([
          ".##..", // row 0
          ".##.#", // row 1
          ".....", // row 2
          "#.##.", // row 3
          "..##.", // row 4
        ]);
        expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(2);
      });
    });

    it("toy map: four small squares and one large, 5 squares", () => {
      expect(iterateMatrixLookingForAdiacentTrees(TOY_MATRIX)).toEqual(5);
    });

    it("map full of trees has 30 squares", () => {
      const matrix = toMatrix([
        "#####", // row 0
        "#####", // row 1
        "#####", // row 2
        "#####", // row 3
        "#####", // row 4
      ]);
      expect(iterateMatrixLookingForAdiacentTrees(matrix)).toEqual(30);
    });
  });

  describe("isARotatedSquareOfTrees", () => {
    it("square not rotated (n = 0): from (0,0) with m = 4, n = 0, so true", () => {
      const matrix = toMatrix([
        "#...#", // row 0
        ".....", // row 1
        ".....", // row 2
        ".....", // row 3
        "#...#", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 0, 4, 0)).toEqual(true);
    });

    it("slightly rotated square: from (0,1) with m = 3, n = 1, so true", () => {
      const matrix = toMatrix([
        ".#...", // row 0
        "....#", // row 1
        ".....", // row 2
        "#....", // row 3
        "...#.", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 1, 3, 1)).toEqual(true);
    });

    it("diamond touching the left border: from (0,2) with m = 2, n = 2, so true", () => {
      const matrix = toMatrix([
        "..#..", // row 0
        ".....", // row 1
        "#...#", // row 2
        ".....", // row 3
        "..#..", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 2, 2, 2)).toEqual(true);
    });

    it("more down than right: from (0,4) with m = 2, n = 4, so true", () => {
      const matrix = toMatrix([
        "....#..", // row 0
        ".......", // row 1
        "#......", // row 2
        ".......", // row 3
        "......#", // row 4
        ".......", // row 5
        "..#....", // row 6
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 4, 2, 4)).toEqual(true);
    });

    it("wrong offsets on a real square: from (0,1) with m = 1, n = 3, so false", () => {
      const matrix = toMatrix([
        ".#...", // row 0
        "....#", // row 1
        ".....", // row 2
        "#....", // row 3
        "...#.", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 1, 1, 3)).toEqual(false);
    });

    it("square going out of the left border: from (0,2) with m = 2, n = 3, so false", () => {
      const matrix = toMatrix([
        "..#..", // row 0
        ".....", // row 1
        "#...#", // row 2
        ".....", // row 3
        "..#..", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 0, 2, 2, 3)).toEqual(false);
    });

    it("square going out of the bottom border: from (2,2) with m = 2, n = 1, so false", () => {
      const matrix = toMatrix([
        "#####", // row 0
        "#####", // row 1
        "#####", // row 2
        "#####", // row 3
        "#####", // row 4
      ]);
      expect(isARotatedSquareOfTrees(matrix, 2, 2, 2, 1)).toEqual(false);
    });
  });

  describe("iterateMatrixLookingForRotatedSquares", () => {
    it("map with one diamond has 1 square", () => {
      const matrix = toMatrix([
        "..#..", // row 0
        ".....", // row 1
        "#...#", // row 2
        ".....", // row 3
        "..#..", // row 4
      ]);
      expect(iterateMatrixLookingForRotatedSquares(matrix)).toEqual(1);
    });

    it("grid of 9 trees has 6 squares", () => {
      const matrix = toMatrix([
        "#..#..#", // row 0
        ".......", // row 1
        ".......", // row 2
        "#..#..#", // row 3
        ".......", // row 4
        ".......", // row 5
        "#..#..#", // row 6
      ]);
      expect(iterateMatrixLookingForRotatedSquares(matrix)).toEqual(6);
    });

    it("rotated grid of 9 trees has 6 squares", () => {
      const matrix = toMatrix([
        "..#....", // row 0
        "....#..", // row 1
        ".#....#", // row 2
        "...#...", // row 3
        "#....#.", // row 4
        "..#....", // row 5
        "....#..", // row 6
      ]);
      expect(iterateMatrixLookingForRotatedSquares(matrix)).toEqual(6);
    });

    it("map with many trees has 5 squares", () => {
      const matrix = toMatrix([
        "#.###", // row 0
        ".##.#", // row 1
        "##.##", // row 2
        ".#.#.", // row 3
        ".##.#", // row 4
      ]);
      expect(iterateMatrixLookingForRotatedSquares(matrix)).toEqual(5);
    });

    it("7x7 map full of trees has 196 squares", () => {
      const matrix = toMatrix([
        "#######", // row 0
        "#######", // row 1
        "#######", // row 2
        "#######", // row 3
        "#######", // row 4
        "#######", // row 5
        "#######", // row 6
      ]);
      expect(iterateMatrixLookingForRotatedSquares(matrix)).toEqual(196);
    });
  });
});
