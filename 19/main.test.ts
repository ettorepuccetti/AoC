import {
  Step,
  WorkFlow,
  buildMachinePart,
  buildStep,
  buildWorkflow,
  computeSingleWorkflow,
  computeStep,
} from "./main";

describe("19", () => {
  test("build step", () => {
    const input = "a<2006:qkq";
    const result = buildStep(input);
    expect(result).toEqual({
      condition: { category: "a", operator: "<", value: 2006 },
      destination: "qkq",
    });
  });

  test("build workflow", () => {
    const input = "px{a<2006:qkq,m>2090:A,rfg}";
    const result = buildWorkflow(input);
    expect(result).toEqual({
      name: "px",
      steps: [
        {
          condition: { category: "a", operator: "<", value: 2006 },
          destination: "qkq",
        },
        {
          condition: { category: "m", operator: ">", value: 2090 },
          destination: "A",
        },
        { destination: "rfg" },
      ],
    });
  });

  test("build machine part", () => {
    const input = "{x:1,m:2,a:3,s:4}";
    const result = buildMachinePart(input);
    expect(result).toEqual({ x: 1, m: 2, a: 3, s: 4 });
  });

  test("compute step false", () => {
    const machinePart = { x: 1, m: 2, a: 3, s: 4 };
    const step: Step = {
      condition: { category: "a", operator: "<", value: 2 },
      destination: "qkq",
    };
    const result = computeStep(machinePart, step);
    expect(result).toBeNull();
  });

  test("compute step true", () => {
    const machinePart = { x: 1, m: 2, a: 3, s: 4 };
    const step: Step = {
      condition: { category: "a", operator: ">", value: 2 },
      destination: "qkq",
    };
    const result = computeStep(machinePart, step);
    expect(result).toEqual("qkq");
  });

  test("compute single workflow", () => {
    const workflow: WorkFlow = buildWorkflow("px{a<2:qkq,m>3:A,rfg}");
    const machinePart = buildMachinePart("{x=787,m=2655,a=1222,s=2876}");
    const result = computeSingleWorkflow(workflow, machinePart);
    expect(result).toEqual("A");
  });

  test("compute single workflow final step", () => {
    const workflow: WorkFlow = buildWorkflow("px{a<2:qkq,m<3:A,rfg}");
    const machinePart = buildMachinePart("{x=787,m=2655,a=1222,s=2876}");
    const result = computeSingleWorkflow(workflow, machinePart);
    expect(result).toEqual("rfg");
  });

  
});
