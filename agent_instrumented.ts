// The same agent with DeepEval observability, plus one tool loaded over MCP.
import "dotenv/config";
import { fileURLToPath } from "node:url";
import { ChatAnthropic } from "@langchain/anthropic";
import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { DeepEvalCallbackHandler } from "deepeval/integrations/langchain";
import { updateCurrentTrace } from "deepeval/tracing";
import { createAgent } from "langchain";
import { isMain } from "./main.ts";
import { getOrderStatus, getRefundPolicy, SUPPORT_PROMPT } from "./tools.ts";

const mcpClient = new MultiServerMCPClient({
  prefixToolNameWithServerName: false, // keep the tool name as the server declares it
  mcpServers: {
    shopease: {
      transport: "stdio",
      command: process.execPath,
      args: [
        "--import",
        import.meta.resolve("tsx"),
        fileURLToPath(new URL("./mcp_server.ts", import.meta.url)),
      ],
    },
  },
});

const agent = createAgent({
  model: new ChatAnthropic({ model: "claude-sonnet-4-6" }),
  tools: [getOrderStatus, getRefundPolicy, ...(await mcpClient.getTools())],
  systemPrompt: SUPPORT_PROMPT,
});

// Captures every LangChain LLM call, tool call and chain step as a DeepEval span.
const deepevalCallback = new DeepEvalCallbackHandler();

export async function supportAgent(userInput: string): Promise<string> {
  const result = await agent.invoke(
    { messages: [{ role: "user", content: userInput }] },
    { callbacks: [deepevalCallback] },
  );
  const reply = result.messages.at(-1)!.text;
  updateCurrentTrace({ output: reply });
  return reply;
}

/** Stops the MCP server process so that scripts can exit. */
export const closeAgent = () => mcpClient.close();

if (isMain(import.meta.url)) {
  console.log(await supportAgent("Where is my order ORD-1042?"));
  await closeAgent();
}
