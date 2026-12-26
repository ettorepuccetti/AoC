import { isASquareOfTrees, iterateMatrixLookingForAdiacentTrees } from "./main";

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
});
