import { Component, Pulse } from "./component";
import { PulseCounter } from "./pulseCounter";

export interface Sender {
  pulseCounter: PulseCounter;
  componentOut: Component[];
  component: Component;
  send(pulse: Pulse): void;
}

export class Sender implements Sender {
  pulseCounter: PulseCounter;
  componentOut: Component[];
  component: Component;

  constructor(
    component: Component,
    pulseCounter: PulseCounter,
    componentOut: Component[]
  ) {
    this.pulseCounter = pulseCounter;
    this.componentOut = componentOut;
    this.component = component;
  }

  send(pulse: Pulse): void {
    this.componentOut.forEach((c) => {
      this.pulseCounter.update(pulse);
      c.receive(pulse, this.component);
    });

    this.componentOut.forEach((c) => {
      c.propagate(pulse);
    });
  }
}
