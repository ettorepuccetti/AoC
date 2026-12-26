// Helpers for tests only: they use Jest globals, so never import this file from a solution.
import * as utils from "./utils";

/**
 * Makes syncReadFile return the given lines instead of reading a file,
 * so a solver can be tested with an inline input: the path it receives is ignored.
 * Restored to the real file read after each test (restoreMocks in the Jest config).
 */
export function givenFileContent(...lines: string[]): void {
  jest.spyOn(utils, "syncReadFile").mockReturnValue(lines);
}
