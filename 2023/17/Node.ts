import { Direction } from "./Direction";

export interface Node {
  pi: number;
  i: number;
  j: number;
  straightLine: number;
  direction?: Direction;
}
