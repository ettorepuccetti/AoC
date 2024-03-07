import { dijkstra } from "./Dijkstra";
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
      pi: this.costMatrix[0][0],
      i: 0,
      j: 0,
      straightLine: 0,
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

    for (let [iNeighbor, jNeighbor, neighbourDirection] of [
      [i + 1, j, Direction.DOWN],
      [i - 1, j, Direction.UP],
      [i, j + 1, Direction.RIGHT],
      [i, j - 1, Direction.LEFT],
    ]) {
      // exclude turn if under minStrainghtLine
      if (
        node.direction &&
        node.direction !== neighbourDirection &&
        node.straightLine < this.minStraightLine
      ) {
        continue;
      }

      //exclude previous node
      if (
        node.direction &&
        ((node.direction === Direction.UP &&
          neighbourDirection === Direction.DOWN) ||
          (node.direction === Direction.DOWN &&
            neighbourDirection === Direction.UP) ||
          (node.direction === Direction.LEFT &&
            neighbourDirection === Direction.RIGHT) ||
          (node.direction === Direction.RIGHT &&
            neighbourDirection === Direction.LEFT))
      ) {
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
        node.direction === neighbourDirection &&
        node.straightLine >= this.maxStraightLine
      ) {
        continue;
      }

      neighbors.push({
        i: iNeighbor,
        j: jNeighbor,
        pi: node.pi + this.costMatrix[iNeighbor][jNeighbor],
        straightLine:
          node.direction === neighbourDirection ? node.straightLine + 1 : 1,
        direction: neighbourDirection,
      });
    }
    return neighbors;
  }

  getShortestPath(): number {
    const destinationNode: Node = dijkstra(this);
    return destinationNode.pi;
  }
}
