import { readFileSync } from "fs";

export type Category = "x" | "m" | "a" | "s";

export type Operator = "<" | ">";

export interface Condition {
  category: Category;
  operator: Operator;
  value: number;
}

export interface Step {
  condition?: Condition;
  destination: string;
}

export interface WorkFlow {
  name: string;
  steps: Step[];
}

export interface MachinePart {
  x: number;
  m: number;
  a: number;
  s: number;
}

const START_WORKFLOW = "in";
const ACCEPTED = "A";
const REJECTED = "R";

export function buildStep(inputString: string): Step {
  if (inputString.split(":").length === 1) {
    return { destination: inputString };
  }
  const category: Category = inputString[0] as Category;
  const operator: Operator = inputString[1] as Operator;
  const value: number = parseInt(inputString.slice(2).split(":")[0]);
  const condition: Condition = { category, operator, value };
  const destination: string = inputString.split(":")[1];
  return { condition, destination };
}

export function buildWorkflow(inputString: string): WorkFlow {
  const name: string = inputString.split("{")[0];

  const stepsString: string = inputString.split("{")[1].split("}")[0];
  const stepArray: string[] = stepsString.split(",");

  const steps: Step[] = stepArray.map(buildStep);

  return { name, steps };
}

export function buildWorkflowMap(inputLines: string[]) {
  let result: Record<string, WorkFlow> = {};
  for (let line of inputLines) {
    const workflow = buildWorkflow(line);
    result[workflow.name] = workflow;
  }
  return result;
}

export function buildMachinePart(inputString: string): MachinePart {
  let result: MachinePart = { x: 0, m: 0, a: 0, s: 0 };
  const attributesList: string[] = inputString.slice(1, -1).split(",");

  for (let attribute of attributesList) {
    const category: Category = attribute[0] as Category;
    const value: number = parseInt(attribute.slice(2));
    result[category] = value;
  }
  return result;
}

export function computeStep(
  machinePart: MachinePart,
  step: Step
): string | null {
  if (step.condition) {
    const { category, operator, value } = step.condition;
    if (operator === "<" && machinePart[category] < value) {
      return step.destination;
    }
    if (operator === ">" && machinePart[category] > value) {
      return step.destination;
    }
  } else {
    return step.destination;
  }
  return null;
}

export function computeSingleWorkflow(
  workflow: WorkFlow,
  machinePart: MachinePart
): string {
  let result: string | null = null;
  let i = 0;
  while (!result && i < workflow.steps.length) {
    let currentStep = workflow.steps[i];
    result = computeStep(machinePart, currentStep);
    i++;
  }
  if (!result) {
    throw new Error("No result found");
  }
  return result;
}

export function computeWorkflowMap(
  workflows: Record<string, WorkFlow>,
  machinePart: MachinePart
): MachinePart | null {
  let result: string = computeSingleWorkflow(
    workflows[START_WORKFLOW],
    machinePart
  );
  while (result !== ACCEPTED && result !== REJECTED) {
    const currentWorkflow = workflows[result];
    result = computeSingleWorkflow(currentWorkflow, machinePart);
  }
  if (result === ACCEPTED) {
    return machinePart;
  }
  return null;
}

function firstSolver() {
  const inputLines = readFileSync("19/input.txt", "utf-8").split("\n");
  const newLineIndex = inputLines.findIndex((line) => line === "");
  const worflowInputLines = inputLines.slice(0, newLineIndex);
  const machinePartInputLines = inputLines.slice(newLineIndex + 1);

  const workflows = buildWorkflowMap(worflowInputLines);
  const machineParts: MachinePart[] =
    machinePartInputLines.map(buildMachinePart);
  const result = machineParts
    .map((machinePart) => computeWorkflowMap(workflows, machinePart))
    .filter((machinePart) => machinePart !== null)
    .map(
      (machinePart) =>
        machinePart!.x + machinePart!.m + machinePart!.a + machinePart!.s
    )
    .reduce((acc, curr) => acc + curr, 0);
  console.log("first puzzle: ", result);
}

firstSolver();
