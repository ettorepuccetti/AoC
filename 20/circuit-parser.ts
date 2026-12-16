import { readFileSync } from "fs";
import { Broadcaster } from "./broadcaster";
import { Component } from "./component";
import { Conjunction } from "./conjunction";
import { FlipFlop } from "./flipFlop";
import { PulseCounter } from "./pulseCounter";
import { RxModule } from "./rx-module";

export class CircuitParser {
  inputLines: string[];
  pulseCounter: PulseCounter;
  componentMap: Map<string, Component> = new Map();

  constructor(fileName: string, pulseCounter: PulseCounter) {
    this.pulseCounter = pulseCounter;

    this.inputLines = readFileSync(fileName, "utf-8")
      .split("\n")
      .filter((line) => line !== "");

    this.instantiateComponents();
    this.linkComponents();
  }

  instantiateComponents() {
    for (let line of this.inputLines) {
      const nameType = line.split(" ")[0];
      const type = nameType[0];
      const name = nameType.substring(1);

      switch (type) {
        case "b":
          this.componentMap.set(
            "broadcaster",
            new Broadcaster(this.pulseCounter)
          );
          break;

        case "%":
          this.componentMap.set(name, new FlipFlop(name, this.pulseCounter));
          break;

        case "&":
          this.componentMap.set(name, new Conjunction(name, this.pulseCounter));
          break;

        default:
          new Error("Unknown component type");
      }
    }

    //part 2
    this.componentMap.set("rx", new RxModule());
  }

  linkComponents() {
    for (let line of this.inputLines) {
      const nameFrom = this.extractNameFrom(line.split(" -> ")[0]);
      const fromComponent = this.componentMap.get(nameFrom);

      const nameTo: string[] = line.split(" -> ")[1].split(", ");
      const toComponents = nameTo.map((name) => this.componentMap.get(name));

      toComponents.forEach((toComponent) => {
        if (toComponent === undefined) {
          //part 2
          throw new Error("Component not found");
        }
        fromComponent!.addToComponentOut(toComponent);
      });
    }
  }

  extractNameFrom(from: string): string {
    if (from[0] === "b") {
      return "broadcaster";
    }
    return from.substring(1);
  }
}
