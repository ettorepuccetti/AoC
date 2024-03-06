import { Graph } from "./Graph";
import { Node } from "./Node";
import { PriorityQueue } from "./PriorityQueue";

export function dijkstra(graph: Graph): Node {
  //initialize
  const startNode: Node = graph.getStartingNode();
  startNode.pi = 0;
  const priorityQueue: PriorityQueue = new PriorityQueue();
  priorityQueue.insert(startNode);

  let revisitedNodesCount: number = 0;
  let recomputeNodesCount: number = 0;
  let destinationNode: Node | undefined = undefined;
  //compute shortest path
  while (!destinationNode) {
    const extracted = priorityQueue.extractMin()!;

    // check if already extracted
    if (priorityQueue.isAlreadyExtracted(extracted)) {
      revisitedNodesCount++;
      continue;
    }
    priorityQueue.addToAlreadyExtracted(extracted);

    recomputeNodesCount++;

    // check if arrived at the end
    if (
      extracted.i === graph.getNumberOfRows() - 1 &&
      extracted.j === graph.getNumberOfColumns() - 1 &&
      (extracted.straightLineHorizontal >= graph.getMinStraightLine() ||
        extracted.straightLineVertical >= graph.getMinStraightLine())
    ) {
      destinationNode = extracted;
    }

    for (let neighbor of graph.getNeighbors(extracted)) {
      priorityQueue.insert(neighbor);
    }
  }
  console.log("revisitedNodesCount", revisitedNodesCount);
  console.log("recomputeNodesCount", recomputeNodesCount);
  return destinationNode;
}

/**
 *
 * @param node the current node
 * @param iNeighbor the `i` coordinate of the candidate neighbor
 * @param jNeighbor the `j` coordinate of the candidate neighbor
 * @param maxStraightLine the number of maximum straight steps allowed
 * @returns `true` if the maximum number of straight steps would be exceeded, `false` otherwise
 */
export function maxStraightLineExceeded(
  node: Node,
  iNeighbor: number,
  jNeighbor: number,
  maxStraightLine: number
): boolean {
  const newStraightLineHorizontal =
    node.straightLineHorizontal + (node.i === iNeighbor ? 1 : 0);
  const newStraightLineVertical =
    node.straightLineVertical + (node.j === jNeighbor ? 1 : 0);

  if (
    newStraightLineHorizontal > maxStraightLine ||
    newStraightLineVertical > maxStraightLine
  ) {
    return true;
  }
  return false;
}

/**
 *
 * @param node the current node
 * @param iNeighbor the `i` coordinate of the candidate neighbor
 * @param jNeighbor the `j` coordinate of the candidate neighbor
 * @param minStraightLine the number of minimum straight steps required before turning
 * @returns `true` if the minimum number of straight steps would not be reached, `false` otherwise
 */
export function minStraightLineNotReached(
  node: Node,
  iNeighbor: number,
  jNeighbor: number,
  minStraightLine: number
): boolean {
  //first node, always ok
  if (!node.previous) {
    return false;
  }

  // attempt to move vertically
  if (iNeighbor !== node.i) {
    // ok if I am already moving vertically or if I have already reached minStraightLine
    if (
      node.straightLineVertical > 0 ||
      node.straightLineHorizontal >= minStraightLine
    ) {
      return false;
    } else {
      return true;
    }
  }
  // attempt to move horizontally
  if (jNeighbor !== node.j) {
    // ok if I am already moving horizontally or if I have already reached minStraightLine
    if (
      node.straightLineHorizontal > 0 ||
      node.straightLineVertical >= minStraightLine
    ) {
      return false;
    } else {
      return true;
    }
  }
  throw new Error("minStraightLineNotReached: Should not happen");
}
