export interface Node {
  enteringCost: number;
  pi: number;
  i: number;
  j: number;
  previous?: Node;
  straightLineHorizontal: number;
  straightLineVertical: number;
}

