import { syncReadFile } from "../utils/utils";
import { Graph } from "./Graph";
import {
  checkMaxStraightLineExceeded,
  checkMinStraightLineNotReached,
} from "./GraphUtils";
import { Node } from "./Node";
import { PriorityQueue } from "./PriorityQueue";

const defaultNode: Node = {
  enteringCost: 0,
  pi: 0,
  i: 0,
  j: 0,
  straightLineHorizontal: 0,
  straightLineVertical: 0,
};

describe("17", () => {
  it("checkStraightLineExceeded Horizontal", () => {
    const node: Node = {
      enteringCost: 3,
      pi: 5,
      i: 10,
      j: 10,
      straightLineHorizontal: 3,
      straightLineVertical: 0,
    };
    expect(checkMaxStraightLineExceeded(node, 10, 11, 3)).toBe(true);
    expect(checkMaxStraightLineExceeded(node, 11, 10, 3)).toBe(false);
  });

  it("checkStraightLineExceeded Vertical", () => {
    const node: Node = {
      enteringCost: 3,
      pi: 5,
      i: 10,
      j: 10,
      straightLineHorizontal: 0,
      straightLineVertical: 3,
    };
    expect(checkMaxStraightLineExceeded(node, 10, 11, 3)).toBe(false);
    expect(checkMaxStraightLineExceeded(node, 11, 10, 3)).toBe(true);
  });

  it("checkStraightLineExceeded not exceed", () => {
    const node: Node = {
      enteringCost: 3,
      pi: 5,
      i: 10,
      j: 10,
      straightLineHorizontal: 2,
      straightLineVertical: 2,
    };
    expect(checkMaxStraightLineExceeded(node, 10, 11, 3)).toBe(false);
    expect(checkMaxStraightLineExceeded(node, 11, 10, 3)).toBe(false);
  });

  it("getNeighbors starting node", () => {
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
  });

  it("getNeighbors exceededStraightLine", () => {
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
      previous: { ...defaultNode, i: 0, j: 2 },
      i: 0,
      j: 3,
      straightLineHorizontal: 3,
    });
    expect(neighbors.length).toBe(1);
    expect(neighbors[0].i).toBe(1);
    expect(neighbors[0].j).toBe(3);
    expect(neighbors[0].straightLineHorizontal).toBe(0);
  });

  it("getNeighbors not exceededStraightLine", () => {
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
      previous: { ...defaultNode, i: 0, j: 2 },
      i: 0,
      j: 3,
      straightLineHorizontal: 1,
    });
    expect(neighbors.length).toBe(2);

    expect(neighbors[0].i).toBe(1);
    expect(neighbors[0].j).toBe(3);
    expect(neighbors[0].straightLineHorizontal).toBe(0);

    expect(neighbors[1].i).toBe(0);
    expect(neighbors[1].j).toBe(4);
    expect(neighbors[1].straightLineHorizontal).toBe(2);
  });

  it("priorityQueue alreadyExtracted", () => {
    const pq = new PriorityQueue(0);
    const node: Node = {
      ...defaultNode,
      i: 10,
      j: 10,
      straightLineHorizontal: 1,
      straightLineVertical: 0,
      previous: { ...defaultNode, i: 10, j: 9 },
    };
    pq.insert(node);
    pq.addToAlreadyExtracted(node);
    expect(
      pq.isAlreadyExtracted({
        ...defaultNode,
        i: 10,
        j: 10,
        straightLineHorizontal: 1,
        straightLineVertical: 0,
        previous: defaultNode,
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
      0
    );
    expect(inputGraph.getShortestPathCost()).toBe(6);
  });

  it("checkMinStraightLineNotReached", () => {
    const node: Node = {
      ...defaultNode,
      i: 10,
      j: 10,
      straightLineHorizontal: 3,
      straightLineVertical: 0,
      previous: defaultNode,
    };
    // min straight line not reached but still moving straight
    expect(checkMinStraightLineNotReached(node, 10, 11, 5)).toBe(false);

    // min straight line reached, attempt to turn allowed
    expect(checkMinStraightLineNotReached(node, 11, 10, 3)).toBe(false);

    // min straight line not reached, attempt to turn not allowed
    expect(checkMinStraightLineNotReached(node, 11, 10, 5)).toBe(true);
  });

  it("djikstra minPath on toy input part 1", () => {
    const inputLines = syncReadFile("17/input.toy.txt").filter(
      (line) => line !== ""
    );
    const inputGraph: Graph = new Graph(inputLines, 3, 0);
    expect(inputGraph.getShortestPathCost()).toBe(102);
  });

  it("djikstra minPath on toy input part 2", () => {
    const inputLines = syncReadFile("17/input.toy.txt").filter(
      (line) => line !== ""
    );
    const inputGraph: Graph = new Graph(inputLines, 10, 4);
    expect(inputGraph.getShortestPathCost()).toBe(94);
  });

  it("min path part2 on mini sample", () => {
    const inputLines: string[] = [
      "111111111111",
      "999999999991",
      "999999999991",
      "999999999991",
      "999999999991",
    ];
    const inputGraph: Graph = new Graph(inputLines, 10, 4);
    expect(inputGraph.getShortestPathCost()).toBe(71);
  });
});
