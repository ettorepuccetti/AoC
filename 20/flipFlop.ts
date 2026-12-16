import { Component, Pulse } from "./component";
import { PulseCounter } from "./pulseCounter";
import { Sender } from "./sender";

export type FlipFlopState = "off" | "on";

export interface FlipFlop extends Component {
  state: FlipFlopState;
  flip(): void;
  isOn(): boolean;
  isOff(): boolean;
}

export class FlipFlop implements FlipFlop {
  state: FlipFlopState = "off";
  sender: Sender;

  constructor(name: string, pulseCounter: PulseCounter) {
    this.name = name;
    this.sender = new Sender(this, pulseCounter, []);
  }

  addToComponentOut(component: Component): void {
    this.sender.componentOut.push(component);
    component.addToComponentIn(this);
  }

  addToComponentIn(component: Component): void {}

  flip() {
    this.state = this.state === "off" ? "on" : "off";
  }

  isOn() {
    return this.state === "on";
  }

  isOff() {
    return this.state === "off";
  }

  receive(input: Pulse, from: Component): void {
    if (input === "high") {
      return;
    }
    this.flip();
  }

  propagate(input: Pulse) {
    if (input === "high") {
      return;
    }
    if (this.isOn()) {
      this.sender.send("high");
      return;
    }

    if (this.isOff()) {
      this.sender.send("low");
      return;
    }
  }
}
