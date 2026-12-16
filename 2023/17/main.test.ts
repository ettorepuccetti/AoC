import { syncReadFile } from "../utils/utils";
import { Direction } from "./Direction";
import { Graph } from "./Graph";
import { Node } from "./Node";
import { PriorityQueue } from "./PriorityQueue";

const defaultNode: Node = {
  pi: 0,
  i: 0,
  j: 0,
  straightLine: 0,
};

describe("17", () => {
  it("getNeighbors starting node", () => {
    const graph: Graph = new Graph(
      [
        "51111", // prettier-ignore
        "91190",
      ],
      3,
      1
    );

    const neighbors = graph.getNeighbors({
      ...defaultNode,
      i: 0,
      j: 0,
    });
    expect(neighbors.length).toBe(2);
    expect(neighbors[0].direction).toBe(Direction.DOWN);
    expect(neighbors[1].straightLine).toBe(1);

    expect(neighbors[1].direction).toBe(Direction.RIGHT);
    expect(neighbors[1].straightLine).toBe(1);
  });

  it("getNeighbors exceededStraightLine", () => {
    const graph: Graph = new Graph(
      [
        "51111", // prettier-ignore
        "91190",
      ],
      3,
      1
    );

    const neighbors = graph.getNeighbors({
      ...defaultNode,
      i: 0,
      j: 3,
      straightLine: 3,
      direction: Direction.RIGHT,
    });
    expect(neighbors.length).toBe(1);
    expect(neighbors[0].i).toBe(1);
    expect(neighbors[0].j).toBe(3);
    expect(neighbors[0].straightLine).toBe(1);
    expect(neighbors[0].direction).toBe(Direction.DOWN);
  });

  it("getNeighbors not exceededStraightLine", () => {
    const graph: Graph = new Graph(
      [
        "51111", // prettier-ignore
        "91190",
      ],
      3,
      1
    );

    const neighbors = graph.getNeighbors({
      ...defaultNode,
      i: 0,
      j: 3,
      straightLine: 1,
      direction: Direction.RIGHT,
    });
    expect(neighbors.length).toBe(2);

    expect(neighbors[0].i).toBe(1);
    expect(neighbors[0].j).toBe(3);
    expect(neighbors[0].direction).toBe(Direction.DOWN);
    expect(neighbors[0].straightLine).toBe(1);

    expect(neighbors[1].i).toBe(0);
    expect(neighbors[1].j).toBe(4);
    expect(neighbors[1].direction).toBe(Direction.RIGHT);
    expect(neighbors[1].straightLine).toBe(2);
  });

  it("priorityQueue alreadyExtracted", () => {
    const pq = new PriorityQueue();
    const node: Node = {
      ...defaultNode,
      i: 10,
      j: 10,
      straightLine: 1,
    };
    pq.insert(node);
    pq.addToAlreadyExtracted(node);
    expect(
      pq.isAlreadyExtracted({
        ...defaultNode,
        i: 10,
        j: 10,
        straightLine: 1,
      })
    ).toBe(true);
  });

  it("djikstra minPath", () => {
    const inputGraph: Graph = new Graph(
      [
        "51111", // prettier-ignore
        "91190",
      ],
      3,
      1
    );
    expect(inputGraph.getShortestPath()).toBe(6);
  });

  it("djikstra minPath on toy input part 1", () => {
    const inputLines = syncReadFile("17/input.toy.txt").filter(
      (line) => line !== ""
    );
    const inputGraph: Graph = new Graph(inputLines, 3, 1);
    expect(inputGraph.getShortestPath()).toBe(102);
  });

  it("djikstra minPath on toy input part 2", () => {
    const inputLines = syncReadFile("17/input.toy.txt").filter(
      (line) => line !== ""
    );
    const inputGraph: Graph = new Graph(inputLines, 10, 4);
    expect(inputGraph.getShortestPath()).toBe(94);
  });

  it("dijkstra on mini sample", () => {
    const inputLines: string[] = [
      "111111111111",
      "999999999991",
      "999999999991",
      "999999999991",
      "999999999991",
    ];
    const inputGraph: Graph = new Graph(inputLines, 10, 4);
    expect(inputGraph.getShortestPath()).toBe(71);
  });

  it("check horizontal and vertical straight lines count on neighbour of starting node", () => {
    const graph: Graph = new Graph(
      [
        "51111", // prettier-ignore
        "91190",
      ],
      3,
      0
    );

    const neighbors = graph.getNeighbors({
      ...defaultNode,
      i: 0,
      j: 0,
    });
    expect(neighbors.length).toBe(2);

    expect(neighbors[0].straightLine).toBe(1);

    expect(neighbors[1].straightLine).toBe(1);
  });
});
