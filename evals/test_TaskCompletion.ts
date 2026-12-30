import { evaluate } from "deepeval";
import { TaskCompletionMetric } from "deepeval/metrics";
import { LLMTestCase } from "deepeval/test-case";
import { closeAgent, supportAgent } from "../agent_instrumented.ts";

const input = "Where is my order ORD-1042?";
const testCase = new LLMTestCase({ input, actualOutput: await supportAgent(input) });

await evaluate([testCase], [new TaskCompletionMetric({ threshold: 0.7, model: "gpt-4o" })]);
await closeAgent();
