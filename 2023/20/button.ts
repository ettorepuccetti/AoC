import { Broadcaster } from "./broadcaster";
import { Component, Pulse } from "./component";
import { PulseCounter } from "./pulseCounter";
import { Sender } from "./sender";

export class Button implements Component {
  name: string = "Button";
  sender: Sender;

  constructor(componentOut: Component[], pulseCounter: PulseCounter) {
    if (componentOut.length !== 1) {
      throw new Error("Button can only be connected to one component");
    }

    if (!(componentOut[0] instanceof Broadcaster)) {
      throw new Error("Button can only be connected to a Broadcaster");
    }

    this.sender = new Sender(this, pulseCounter, componentOut);
  }

  receive(input: Pulse, from: Component): void {
    throw new Error("Button cannot receive pulses");
  }

  propagate(): void {}

  addToComponentOut(component: Component): void {
    this.sender.componentOut.push(component);
    component.addToComponentIn(this);
  }

  addToComponentIn(component: Component): void {
    throw new Error("Button cannot have components in");
  }

  press() {
    this.sender.send("low");
  }
}
