import { readFileSync } from "fs";
import { START_WORKFLOW, Step, WorkFlow, buildWorkflowMap } from "./main";
import {
  MachinePartInterval,
  computeStepInterval,
  countAcceptedOccurences,
  countFromIntervals,
} from "./main2";

describe("19 part 2", () => {
  test("compute step interval <", () => {
    const step: Step = {
      condition: { category: "a", operator: "<", value: 2000 },
      destination: "qkq",
    };
    const machinePartInterval: MachinePartInterval = {
      x: { min: 1, max: 4000 },
      m: { min: 1, max: 4000 },
      a: { min: 1, max: 4000 },
      s: { min: 1, max: 4000 },
    };
    const result = computeStepInterval(step, machinePartInterval);
    expect(result).toEqual({
      destination: step.destination,
      machinePartIntervalMatching: {
        x: { min: 1, max: 4000 },
        m: { min: 1, max: 4000 },
        a: { min: 1, max: 1999 },
        s: { min: 1, max: 4000 },
      },
      machinePartIntervalLeftover: {
        x: { min: 1, max: 4000 },
        m: { min: 1, max: 4000 },
        a: { min: 2000, max: 4000 },
        s: { min: 1, max: 4000 },
      },
    });
  });

  test("compute step interval >", () => {
    const step: Step = {
      condition: { category: "a", operator: ">", value: 2000 },
      destination: "qkq",
    };
    const machinePartInterval: MachinePartInterval = {
      x: { min: 1, max: 4000 },
      m: { min: 1, max: 4000 },
      a: { min: 1, max: 4000 },
      s: { min: 1, max: 4000 },
    };
    const result = computeStepInterval(step, machinePartInterval);
    expect(result).toEqual({
      destination: step.destination,
      machinePartIntervalMatching: {
        x: { min: 1, max: 4000 },
        m: { min: 1, max: 4000 },
        a: { min: 2001, max: 4000 },
        s: { min: 1, max: 4000 },
      },
      machinePartIntervalLeftover: {
        x: { min: 1, max: 4000 },
        m: { min: 1, max: 4000 },
        a: { min: 1, max: 2000 },
        s: { min: 1, max: 4000 },
      },
    });
  });

  test("countFromIntervals", () => {
    const machinePartInterval: MachinePartInterval = {
      x: { min: 1, max: 10 },
      m: { min: 1, max: 10 },
      a: { min: 1, max: 10 },
      s: { min: 1, max: 4000 },
    };
    const result = countFromIntervals(machinePartInterval);
    expect(result).toBe(4000 * 10 * 10 * 10);
  });

  test("countAcceptedOccurences basic", () => {
    const workflows: Record<string, WorkFlow> = {
      [START_WORKFLOW]: {
        name: START_WORKFLOW,
        steps: [
          {
            condition: { category: "x", operator: "<", value: 2000 },
            destination: "first",
          },
          { destination: "R" },
        ],
      },
      first: {
        name: "first",
        steps: [
          {
            condition: { category: "m", operator: ">", value: 3500 },
            destination: "A",
          },
          { destination: "R" },
        ],
      },
    };
    const result = countAcceptedOccurences(workflows);
    expect(result).toBe(1999 * 500 * 4000 * 4000);
  });

  test("countAcceptedOccurences intermediate", () => {
    const workflows: Record<string, WorkFlow> = {
      [START_WORKFLOW]: {
        name: START_WORKFLOW,
        steps: [
          {
            condition: { category: "x", operator: "<", value: 2000 },
            destination: "first",
          },
          { destination: "second" },
        ],
      },
      first: {
        name: "first",
        steps: [
          {
            condition: { category: "m", operator: ">", value: 3500 },
            destination: "A",
          },
          { destination: "R" },
        ],
      },
      second: {
        name: "second",
        steps: [
          {
            condition: { category: "a", operator: "<", value: 10 },
            destination: "A",
          },
          { destination: "R" },
        ],
      },
    };
    const result = countAcceptedOccurences(workflows);
    expect(result).toBe(1999 * 500 * 4000 * 4000 + 2001 * 4000 * 9 * 4000);
  });

  test("countAcceptedOccurences difficult", () => {
    const workflows: Record<string, WorkFlow> = {
      [START_WORKFLOW]: {
        name: START_WORKFLOW,
        steps: [
          {
            condition: { category: "x", operator: "<", value: 2000 },
            destination: "first",
          },
          { destination: "second" },
        ],
      },
      first: {
        name: "first",
        steps: [
          {
            condition: { category: "m", operator: ">", value: 3500 },
            destination: "A",
          },
          { destination: "second" },
        ],
      },
      second: {
        name: "second",
        steps: [
          {
            condition: { category: "a", operator: "<", value: 10 },
            destination: "A",
          },
          { destination: "R" },
        ],
      },
    };
    const result = countAcceptedOccurences(workflows);
    expect(result).toBe(
      1999 * 500 * 4000 * 4000 + // pass through first and accept
        2001 * 4000 * 9 * 4000 + // pass directly to second and accept
        1999 * 3500 * 9 * 4000 // pass through first, then second, then accept
    );
  });

  test("toy sample", () => {
    const inputLines: string[] = readFileSync(
      "19/input.toy.txt",
      "utf-8"
    ).split("\n");
    const emptyLineIndex = inputLines.indexOf("");
    const workflows: Record<string, WorkFlow> = buildWorkflowMap(
      inputLines.slice(0, emptyLineIndex)
    );
    const result = countAcceptedOccurences(workflows);
    expect(result).toBe(167409079868000);
  });
});
