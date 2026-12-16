import { Component, Pulse } from "./component";

export class RxModule implements Component {
  name: string = "rx";
  lowPulseReceived: number = 0;
  highPulseReceived: number = 0;

  componentsIn: Component[] = [];

  constructor() {}

  receive(input: Pulse): void {
    if (input === "low") {
      this.lowPulseReceived++;
    } else {
      this.highPulseReceived++;
    }
  }

  propagate(input: Pulse): void {}

  addToComponentOut(component: Component): void {
    throw new Error("Method not implemented.");
  }

  addToComponentIn(component: Component): void {
    this.componentsIn.push(component);
  }

  hasReceivedSingleLowPulse(): boolean {
    return this.lowPulseReceived === 1;
  }

  resetLowPulseReceived(): void {
    this.lowPulseReceived = 0;
  }

  resetHighPulseReceived(): void {
    this.highPulseReceived = 0;
  }
}
