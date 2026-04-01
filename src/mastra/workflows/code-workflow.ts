import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const understandTask = createStep({
  id: "understand-task",
  inputSchema: z.object({ task: z.string() }),
  outputSchema: z.object({ plan: z.string() }),
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent("codeAgent");
    console.log("Generating plan for task:", inputData.task);
    console.log("agent:", agent);
    console.log("mastra:", mastra);
    const res = await agent.generate(
      `Explain what changes are needed:\n${inputData.task}`,
    );
    return { plan: res.text };
  },
});

const generateChanges = createStep({
  id: "generate-changes",
  inputSchema: z.object({ plan: z.string() }),
  outputSchema: z.object({ patch: z.string() }),
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent("codeAgent");
    const res = await agent.generate(`Create a git patch:\n${inputData.plan}`);
    return { patch: res.text };
  },
});

const createPR = createStep({
  id: "create-pr",
  inputSchema: z.object({ patch: z.string() }),
  outputSchema: z.object({ prUrl: z.string() }),
  execute: async ({ inputData }) => {
    // Use fetch to call GitHub API with token
    // Create branch → apply patch → commit → push → PR
    return { prUrl: "https://github.com/your-repo/pull/123" };
  },
});

const codeWorkflow = createWorkflow({
  id: "code-workflow",
  inputSchema: z.object({ task: z.string() }),
  outputSchema: z.object({ prUrl: z.string() }),
})
  .then(understandTask)
  .then(generateChanges)
  .then(createPR);

codeWorkflow.commit();

export { codeWorkflow };
