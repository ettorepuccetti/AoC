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
    const extracted = priorityQueue.extractMin();

    // check if already extracted
    if (priorityQueue.isAlreadyExtracted(extracted)) {
      revisitedNodesCount++;
      continue;
    }

    // if not, add it now to already extracted
    priorityQueue.addToAlreadyExtracted(extracted);
    recomputeNodesCount++;

    // check if arrived at the end
    if (
      extracted.i === graph.getNumberOfRows() - 1 &&
      extracted.j === graph.getNumberOfColumns() - 1 &&
      extracted.straightLine >= graph.getMinStraightLine()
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
