import { Broadcaster } from "./broadcaster";
import { Button } from "./button";
import { CircuitParser } from "./circuit-parser";
import { Component } from "./component";
import { Conjunction } from "./conjunction";
import { FlipFlop } from "./flipFlop";
import { PulseCounter } from "./pulseCounter";

describe("", () => {
  it("manual created circuit", () => {
    //GIVEN

    const pulseCounter: PulseCounter = new PulseCounter();
    const map: Map<String, Component> = new Map();

    // declare components with no relations
    const broadcaster: Broadcaster = new Broadcaster(pulseCounter);
    map.set("broadcaster", broadcaster);

    let a: Component = new FlipFlop("a", pulseCounter);
    map.set("a", a);

    let b: Component = new FlipFlop("b", pulseCounter);
    map.set("b", b);

    let c: Component = new FlipFlop("c", pulseCounter);
    map.set("c", c);

    let inv: Component = new Conjunction("inv", pulseCounter);
    map.set("inv", inv);

    //declare relations

    //broadcaster -> a, b, c
    broadcaster.addToComponentOut(a);
    broadcaster.addToComponentOut(b);
    broadcaster.addToComponentOut(c);

    //a -> b
    a.addToComponentOut(b);

    //b -> c
    b.addToComponentOut(c);

    //c -> inv
    c.addToComponentOut(inv);

    //inv -> a
    inv.addToComponentOut(a);

    //button
    const button: Button = new Button([broadcaster], pulseCounter);

    //WHEN
    for (let i = 0; i < 1; i++) {
      // button push
      button.press();
    }

    //THEN
    expect(pulseCounter.lowPulseCount).toBe(8);
    expect(pulseCounter.highPulseCount).toBe(4);
  });

  it("circuit from file", () => {
    //GIVEN
    const pulseCounter: PulseCounter = new PulseCounter();
    const circuitParser: CircuitParser = new CircuitParser(
      "20/input.toy.txt",
      pulseCounter
    );

    //broadcaster
    const broadcaster = circuitParser.componentMap.get("broadcaster");

    //button
    const button: Button = new Button([broadcaster!], pulseCounter);

    //WHEN
    button.press();

    //THEN
    expect(pulseCounter.lowPulseCount).toBe(8);
    expect(pulseCounter.highPulseCount).toBe(4);
  });
});
