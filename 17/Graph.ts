import {
  dijkstra,
  maxStraightLineExceeded,
  minStraightLineNotReached,
} from "./Dijkstra";
import { Direction } from "./Direction";
import { Node } from "./Node";

export class Graph {
  costMatrix: number[][] = [];
  shortestPath: Node[] = [];
  minStraightLine: number;
  maxStraightLine: number;

  constructor(
    inputLines: string[],
    maxStraightLine: number,
    minStraightLine: number
  ) {
    this.costMatrix = inputLines.map((line) =>
      line.split("").map((num) => parseInt(num))
    );
    this.maxStraightLine = maxStraightLine;
    this.minStraightLine = minStraightLine;
  }

  getMinStraightLine(): number {
    return this.minStraightLine;
  }

  getNumberOfRows(): number {
    return this.costMatrix.length;
  }

  getNumberOfColumns(): number {
    return this.costMatrix[0].length;
  }

  getStartingNode(): Node {
    return {
      enteringCost: this.costMatrix[0][0],
      pi: this.costMatrix[0][0],
      i: 0,
      j: 0,
      straightLineHorizontal: 0,
      straightLineVertical: 0,
    };
  }

  getNeighbors(node: Node): Node[] {
    const neighbors: Node[] = [];
    const { i, j } = node;

    //last node
    if (
      i === this.costMatrix.length - 1 &&
      j === this.costMatrix[0].length - 1
    ) {
      return [];
    }

    for (let [iNeighbor, jNeighbor, direction] of [
      [i + 1, j, Direction.DOWN],
      [i - 1, j, Direction.UP],
      [i, j + 1, Direction.RIGHT],
      [i, j - 1, Direction.LEFT],
    ]) {
      //exclude previous node
      if (iNeighbor === node.previous?.i && jNeighbor === node.previous?.j) {
        continue;
      }
      // row out of bounds
      if (iNeighbor < 0 || iNeighbor >= this.costMatrix.length) {
        continue;
      }
      // column out of bounds
      if (jNeighbor < 0 || jNeighbor >= this.costMatrix[0].length) {
        continue;
      }
      // exclude straight line
      if (
        maxStraightLineExceeded(
          node,
          iNeighbor,
          jNeighbor,
          this.maxStraightLine
        )
      ) {
        continue;
      }
      // exclude turn if under minStrainghtLine
      if (
        minStraightLineNotReached(
          node,
          iNeighbor,
          jNeighbor,
          this.minStraightLine
        )
      ) {
        continue;
      }

      neighbors.push({
        i: iNeighbor,
        j: jNeighbor,
        enteringCost: this.costMatrix[iNeighbor][jNeighbor],
        pi: node.pi + this.costMatrix[iNeighbor][jNeighbor],
        previous: node,
        straightLineHorizontal:
          iNeighbor === i ? node.straightLineHorizontal + 1 : 0,
        straightLineVertical:
          jNeighbor === j ? node.straightLineVertical + 1 : 0,
        direction,
      });
    }
    return neighbors;
  }

  private collectShortestPath(): void {
    //retrieve shortest path
    let lastNode = dijkstra(this);
    while (lastNode.previous) {
      this.shortestPath.push(lastNode);
      lastNode = lastNode.previous;
    }
  }

  getShortestPathCost(): number {
    if (this.shortestPath.length === 0) {
      this.collectShortestPath();
    }
    return this.shortestPath.reduce((acc, node) => acc + node.enteringCost, 0);
  }

  printShortestPath(): void {
    if (this.shortestPath.length === 0) {
      this.collectShortestPath();
    }
    this.costMatrix.forEach((row, indexI) =>
      console.log(
        row
          .map((num, indexJ) => {
            const node = this.shortestPath.find(
              (node) => node.i === indexI && node.j === indexJ
            );
            if (node) {
              return "X";
            }
            return num;
          })
          .join("")
      )
    );
  }
}
