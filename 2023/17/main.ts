import { syncReadFile } from "../utils/utils";
import { Graph } from "./Graph";

function firstPuzzleSolver(filePath: string) {
  const now: number = Date.now();
  const inputLines = syncReadFile(filePath).filter((line) => line !== "");
  const inputGraph: Graph = new Graph(inputLines, 3, 1);
  console.log(
    "First puzzle: ",
    inputGraph.getShortestPath(),
    "in",
    (Date.now() - now) / 1000,
    "seconds"
  );
}

function secondPuzzleSolver(filePath: string) {
  const now = Date.now();
  const inputLines = syncReadFile(filePath).filter((line) => line !== "");
  const inputGraph: Graph = new Graph(inputLines, 10, 4);
  console.log(
    "Second puzzle: ",
    inputGraph.getShortestPath(),
    "in ",
    (Date.now() - now) / 1000,
    "seconds"
  );
}

// firstPuzzleSolver("17/input.txt");
secondPuzzleSolver("17/input.txt");
