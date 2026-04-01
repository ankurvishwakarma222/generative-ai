import { Agent } from "@mastra/core/agent";

export const codeAgent = new Agent({
  id: "codeAgent",
  name: "Code Fixer",
  instructions: "You write code patches and fix issues.",
  model: "ollama-cloud/minimax-m2.5",
});
