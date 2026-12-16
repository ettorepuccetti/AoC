import { Node } from "./Node";

export class PriorityQueue {
  private queue: Node[] = [];
  private alreadyExtractedNodes: Pick<
    Node,
    "i" | "j" | "straightLine" | "direction"
  >[] = [];

  public extractMin() {
    const extracted = this.queue.shift();
    if (!extracted) {
      throw new Error("Priority queue is empty");
    }
    return extracted;
  }

  public insert(node: Node) {
    this.queue.push(node);
    this.queue.sort((a, b) => a.pi - b.pi);
  }

  public isEmpty() {
    return this.queue.length === 0;
  }

  public addToAlreadyExtracted(node: Node) {
    this.alreadyExtractedNodes.push({
      i: node.i,
      j: node.j,
      straightLine: node.straightLine,
      direction: node.direction,
    });
  }

  public isAlreadyExtracted(node: Node) {
    for (let nodeInQueue of this.alreadyExtractedNodes) {
      if (
        node.i === nodeInQueue.i &&
        node.j === nodeInQueue.j &&
        node.straightLine === nodeInQueue.straightLine
        && node.direction === nodeInQueue.direction
      ) {
        return true;
      }
    }
    return false;
  }
}
