import { Component, Pulse } from "./component";
import { PulseCounter } from "./pulseCounter";
import { Sender } from "./sender";

export interface Conjunction extends Component {
  state: Map<Component, Pulse>;
  propagate(input: Pulse): void;
  getInConnections(): Component[];
  //part2
  highPulseSent: number;
  lowPulseSent: number;
}

export class Conjunction implements Conjunction {
  state: Map<Component, Pulse>;
  sender: Sender;
  highPulseSent = 0;
  lowPulseSent = 0;

  constructor(name: string, pulseCounter: PulseCounter) {
    this.name = name;
    this.state = new Map();
    this.sender = new Sender(this, pulseCounter, []);
  }

  addToComponentOut(component: Component): void {
    this.sender.componentOut.push(component);
    component.addToComponentIn(this);
  }

  addToComponentIn(component: Component): void {
    this.state.set(component, "low");
  }

  getInConnections(): Component[] {
    return Array.from(this.state.keys());
  }

  receive(input: Pulse, from: Component): void {
    if (!this.state.has(from)) {
      throw new Error("Sender not recognized");
    }
    this.state.set(from, input);
  }

  propagate(input: Pulse): void {
    for (const pulse of this.state.values()) {
      if (pulse === "low") {
        this.highPulseSent++;
        this.sender.send("high");
        return;
      }
    }
    this.lowPulseSent++;
    this.sender.send("low");
  }
}
