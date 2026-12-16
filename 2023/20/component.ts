import { PulseCounter } from "./pulseCounter";
import { Sender } from "./sender";

export type Pulse = "low" | "high";

export interface Component {
  name: string;
  receive(input: Pulse, from: Component): void;
  propagate(input: Pulse): void;
  addToComponentOut(component: Component): void;
  addToComponentIn(component: Component): void;
}

export class GenericComponent implements Component {
  name = "GenericComponent";
  sender: Sender = new Sender(this, new PulseCounter(), []);
  receive(input: Pulse, from: Component): void {}
  propagate(): void {}
  addToComponentOut(component: Component): void {}
  addToComponentIn(component: Component): void {}
}
