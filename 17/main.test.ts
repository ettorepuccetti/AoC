import { syncReadFile } from "../utils/utils";
import { maxStraightLineExceeded, minStraightLineNotReached } from "./Dijkstra";
import { Graph } from "./Graph";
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
    expect(maxStraightLineExceeded(node, 10, 11, 3)).toBe(true);
    expect(maxStraightLineExceeded(node, 11, 10, 3)).toBe(false);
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
    expect(maxStraightLineExceeded(node, 10, 11, 3)).toBe(false);
    expect(maxStraightLineExceeded(node, 11, 10, 3)).toBe(true);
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
    expect(maxStraightLineExceeded(node, 10, 11, 3)).toBe(false);
    expect(maxStraightLineExceeded(node, 11, 10, 3)).toBe(false);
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

    expect(neighbors[0].enteringCost).toBe(9);
    expect(neighbors[0].i).toBe(1);
    expect(neighbors[0].j).toBe(3);
    expect(neighbors[0].straightLineHorizontal).toBe(0);
    expect(neighbors[0].straightLineVertical).toBe(1);

    expect(neighbors[1].i).toBe(0);
    expect(neighbors[1].j).toBe(4);
    expect(neighbors[1].straightLineHorizontal).toBe(2);
  });

  it("priorityQueue alreadyExtracted", () => {
    const pq = new PriorityQueue();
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
    expect(minStraightLineNotReached(node, 10, 11, 5)).toBe(false);

    // min straight line reached, attempt to turn allowed
    expect(minStraightLineNotReached(node, 11, 10, 3)).toBe(false);

    // attempt to move vertically, min straight line not reached, NOT allowed
    expect(minStraightLineNotReached(node, 11, 10, 4)).toBe(true);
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

  it("dijkstra on mini sample", () => {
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

    expect(neighbors[0].enteringCost).toBe(9);
    expect(neighbors[0].straightLineHorizontal).toBe(0);
    expect(neighbors[0].straightLineVertical).toBe(1);

    expect(neighbors[1].enteringCost).toBe(1);
    expect(neighbors[1].straightLineHorizontal).toBe(1);
    expect(neighbors[1].straightLineVertical).toBe(0);
  });
});
