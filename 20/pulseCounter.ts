import { Pulse } from "./component";

export interface PulseCounter {
  lowPulseCount: number;
  highPulseCount: number;
}

export class PulseCounter implements PulseCounter {
  lowPulseCount: number = 0;
  highPulseCount: number = 0;
  update(pulse: Pulse) {
    if (pulse === "low") {
      this.lowPulseCount++;
    } else {
      this.highPulseCount++;
    }
  }
}