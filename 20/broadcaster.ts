import { Component, Pulse } from "./component";
import { PulseCounter } from "./pulseCounter";
import { Sender } from "./sender";

export interface Broadcaster extends Component {}

export class Broadcaster implements Broadcaster {
  name: string = "broadcaster";
  sender: Sender;

  constructor(pulseCounter: PulseCounter) {
    this.sender = new Sender(this, pulseCounter, []);
  }

  receive(input: Pulse, from: Component): void {
    this.sender.send(input);
  }

  propagate(input: Pulse): void {}

  addToComponentOut(component: Component): void {
    this.sender.componentOut.push(component);
    component.addToComponentIn(this);
  }
}
