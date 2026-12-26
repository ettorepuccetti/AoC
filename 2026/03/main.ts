import { debug, syncReadFile } from "../utils/utils";

export function readTreeMatrixFromFile(filePath: string): string[][] {
  const lines = syncReadFile(filePath);
  return lines.map((line) => line.split(""));
}

/** given a matrix cell and a square length, check wheter there is a tree in all the three directions:
 * same row, column + length
 * same column, row + length
 * row + length, column + length
 *
 * If the matrix is smaller than the length, return false.
 */
export function isASquareOfTrees(matrix: string[][], row: number, column: number, length: number): boolean {
  const rowLength = matrix.length;
  const columnLength = matrix[0].length;

  if (row + length >= rowLength || column + length >= columnLength) {
    return false;
  }

  const right = matrix[row][column + length] === "#";
  const down = matrix[row + length][column] === "#";
  const diagonal = matrix[row + length][column + length] === "#";

  if (right && down && diagonal) {
    debug(`Found a square of trees at row ${row}, column ${column} with length ${length}`);
  }

  return right && down && diagonal;
}

export function iterateMatrixLookingForAdiacentTrees(matrix: string[][]): number {
  let count = 0;
  // starting from (0,0) keep the starting point fixed, augment the length of the square and check isASquareOfTrees until the length is bigger than the matrix size.
  // then move the starting point to the right and repeat until the starting point is at the end of the row, then start from the next row.
  // untill the end of the matrix is reached.
  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < matrix[0].length; column++) {
      for (let length = 1; length < Math.min(matrix.length - row, matrix[0].length - column); length++) {
        if (matrix[row][column] === "#" && isASquareOfTrees(matrix, row, column, length)) {
          count++;
        }
      }
    }
  }
  return count;
}

export function firstPuzzleResolver(filePath: string): number {
  const matrix = readTreeMatrixFromFile(filePath);
  const result = iterateMatrixLookingForAdiacentTrees(matrix);
  return result;
}

export function iterateMatrixLookingForRotatedSquares(matrix: string[][]): number {
  let count = 0;
  // starting from (0,0) and keeping the starting point fixed, augment the length of the square, but this time,
  // augmenting the length means that we can go right and down for a number of cell equal to length (in total).
  // We have to go right at least one cell, while we can go down 0 or more cells. For each combination
  // we check the presence of trees in the rotated square.

  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < matrix[0].length; column++) {
      if (matrix[row][column] !== "#") {
        continue;
      }

      // initially maxLength is always the length of the matrix (assuming it is a square matrix).
      // TODO: check for optimizations
      const maxLength = matrix.length;
      for (let length = 1; length < maxLength; length++) {
        // for each length, we have to check all the possible combinations of m and n such that m + n = length and m > 0 and n >= 0.
        // m is the number of cells we go right, while n is the number of cells we go down.
        for (let m = length; m > 0; m--) {
          const n = length - m;
          if (isARotatedSquareOfTrees(matrix, row, column, m, n)) {
            count++;
          }
        }
      }
    }
  }
  return count;
}
/**
 * Check if there is a tree in a rotated version of a square.
 * Given the starting point (row, column), it checks the presence of trees in the following positions:
 * - (row + n, column + m)
 * - (row + n + m, column + m - n)
 * - (row + m, column - n)
 * @param matrix input matrix
 * @param row starting row
 * @param column starting column
 * @param m offset in terms of columns
 * @param n offset in terms of rows
 */
export function isARotatedSquareOfTrees(
  matrix: string[][],
  row: number,
  column: number,
  m: number,
  n: number,
): boolean {
  // If even on one of the positions we are out of bounds, return false.
  if (
    row + n >= matrix.length ||
    column + m >= matrix[0].length ||
    row + n + m >= matrix.length ||
    column + m - n < 0 ||
    row + m >= matrix.length ||
    column - n < 0
  ) {
    return false;
  }

  const first = matrix[row + n][column + m] === "#";
  const second = matrix[row + n + m][column + m - n] === "#";
  const third = matrix[row + m][column - n] === "#";

  if (first && second && third) {
    debug(`Found a rotated square of trees at row ${row}, column ${column} with offsets m=${m}, n=${n}`);
  }

  return first && second && third;
}

function secondPuzzleResolver(filePath: string): number {
  const matrix = readTreeMatrixFromFile(filePath);
  const result = iterateMatrixLookingForRotatedSquares(matrix);
  return result;
}

console.log("03/firstPuzzleResolver", firstPuzzleResolver("03/input.txt"));
console.log("03/secondPuzzleResolver", secondPuzzleResolver("03/input.txt"));
