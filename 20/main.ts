import { Button } from "./button";
import { CircuitParser } from "./circuit-parser";
import { Component } from "./component";
import { Conjunction } from "./conjunction";
import { PulseCounter } from "./pulseCounter";
import { RxModule } from "./rx-module";

function firstPuzzle() {
  const pulseCounter = new PulseCounter();
  const circuitParser: CircuitParser = new CircuitParser(
    "20/input.txt",
    pulseCounter
  );

  //broadcaster
  const broadcaster: Component = circuitParser.componentMap.get("broadcaster")!;

  //button
  const button: Button = new Button([broadcaster!], pulseCounter);

  for (let i = 0; i < 1000; i++) {
    button.press();
  }

  console.log(
    "first puzzle:",
    pulseCounter.lowPulseCount * pulseCounter.highPulseCount
  );
}

function secondPuzzle() {
  const pulseCounter = new PulseCounter();
  const circuitParser: CircuitParser = new CircuitParser(
    "20/input.txt",
    pulseCounter
  );

  //broadcaster
  const broadcaster: Component = circuitParser.componentMap.get("broadcaster")!;

  //button
  const button: Button = new Button([broadcaster!], pulseCounter);

  //rx
  const rx: RxModule = circuitParser.componentMap.get("rx")! as RxModule;

  const componentInOfRx: Conjunction = rx.componentsIn[0] as Conjunction;

  const componentsConnected: Component[] = componentInOfRx.getInConnections();

  const roundForEachComponent: number[] = Array(4);

  componentsConnected.forEach((component, i) => {
    roundForEachComponent[i] = getNumberOfRoundForHighPulse(component.name);
  });
}

function getNumberOfRoundForHighPulse(componentName: string): number {
  const pulseCounter = new PulseCounter();
  const circuitParser: CircuitParser = new CircuitParser(
    "20/input.txt",
    pulseCounter
  );

  //broadcaster
  const broadcaster: Component = circuitParser.componentMap.get("broadcaster")!;

  //button
  const button: Button = new Button([broadcaster!], pulseCounter);

  //component to monitor
  const component: Component = circuitParser.componentMap.get(componentName)!;

  if (!(component instanceof Conjunction)) {
    throw new Error("Component is not a flip flop");
  }

  let round = 0;

  while (true) {
    button.press();

    if (component.highPulseSent === 1) {
      console.log(component.name, round);
      return round;
    }

    component.highPulseSent = 0;
    component.lowPulseSent = 0;
    round++;
  }
}

firstPuzzle();
secondPuzzle();
