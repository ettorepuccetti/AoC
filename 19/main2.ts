import { Category, START_WORKFLOW, Step, WorkFlow } from "./main";

export type Interval = { min: number; max: number };

export type MachinePartInterval = Record<Category, Interval>;

export interface StepIntervalResult {
  destination: string;
  machinePartIntervalMatching: MachinePartInterval;
  machinePartIntervalLeftover: MachinePartInterval | null;
}
function cloneMachinePartInterval(machinePartInterval: MachinePartInterval) {
  return JSON.parse(JSON.stringify(machinePartInterval));
}

export function countFromIntervals(
  machinePartInterval: MachinePartInterval
): number {
  let result = 1;

  for (let category in machinePartInterval) {
    const interval = machinePartInterval[category as Category];
    result *= interval.max - interval.min + 1;
  }

  return result;
}

export function computeStepInterval(
  step: Step,
  machinePartInterval: MachinePartInterval
): StepIntervalResult {
  if (!step.condition) {
    return {
      destination: step.destination,
      machinePartIntervalMatching: machinePartInterval,
      machinePartIntervalLeftover: null,
    };
  }

  const { category, operator, value } = step.condition;
  const machinePartIntervalMatching =
    cloneMachinePartInterval(machinePartInterval);
  const machinePartIntervalLeftover =
    cloneMachinePartInterval(machinePartInterval);

  if (operator === "<") {
    machinePartIntervalMatching[category].max = value - 1;
    machinePartIntervalLeftover[category].min = value;
  }

  if (operator === ">") {
    machinePartIntervalMatching[category].min = value + 1;
    machinePartIntervalLeftover[category].max = value;
  }

  return {
    destination: step.destination,
    machinePartIntervalMatching: machinePartIntervalMatching,
    machinePartIntervalLeftover: machinePartIntervalLeftover,
  };
}

let workflows: Record<string, WorkFlow>;

export function computeWorkflowInterval(
  workflow: WorkFlow,
  machinePartInterval: MachinePartInterval
): number {
  let result = 0;
  let machinePartIntervalConsidered = machinePartInterval;
  for (let step of workflow.steps) {
    const stepIntervalResult: StepIntervalResult = computeStepInterval(
      step,
      machinePartIntervalConsidered
    );

    if (stepIntervalResult.destination === "A") {
      result += countFromIntervals(
        stepIntervalResult.machinePartIntervalMatching
      );
    }

    if (stepIntervalResult.destination === "R") {
      result += 0;
    }

    if (
      stepIntervalResult.destination !== "A" &&
      stepIntervalResult.destination !== "R"
    ) {
      result += computeWorkflowInterval(
        workflows[stepIntervalResult.destination],
        stepIntervalResult.machinePartIntervalMatching
      );

      if (!stepIntervalResult.machinePartIntervalLeftover) {
        break;
      }

      machinePartIntervalConsidered =
        stepIntervalResult.machinePartIntervalLeftover;
    }
  }
  return result;
}

export function countAcceptedOccurences(
  workflowsInput: Record<string, WorkFlow>
) {
  workflows = workflowsInput;
  return computeWorkflowInterval(workflowsInput[START_WORKFLOW], {
    x: { min: 1, max: 4000 },
    m: { min: 1, max: 4000 },
    a: { min: 1, max: 4000 },
    s: { min: 1, max: 4000 },
  });
}
