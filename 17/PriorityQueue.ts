import { Node } from "./Node";

export class PriorityQueue {
  constructor(public minStraightLine: number) {}

  private queue: Node[] = [];
  private alreadyExtractedNodes: [number, number, number, number][] = [];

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
    this.alreadyExtractedNodes.push([
      node.i,
      node.j,
      node.straightLineHorizontal,
      node.straightLineVertical,
    ]);
  }

  public isAlreadyExtracted(node: Node) {
    for (let [i, j, straightLineHorizontal, straightLineVertical] of this
      .alreadyExtractedNodes) {
      if (
        node.i === i &&
        node.j === j &&
        node.straightLineHorizontal === straightLineHorizontal &&
        node.straightLineVertical === straightLineVertical
        //  &&
        // (neighbor.straightLineHorizontal => this.minStraightLine ||
        //   neighbor.straightLineVertical => this.minStraightLine)
      ) {
        return true;
      }
    }
    return false;
  }
}
