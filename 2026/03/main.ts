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

console.log("03/firstPuzzleResolver", firstPuzzleResolver("03/input.txt"));
