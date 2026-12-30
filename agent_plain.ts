// A simple customer-support agent built with LangChain + Claude. No evaluation code.
import "dotenv/config";
import { ChatAnthropic } from "@langchain/anthropic";
import { createAgent } from "langchain";
import { isMain } from "./main.ts";
import { getOrderStatus, getRefundPolicy, SUPPORT_PROMPT } from "./tools.ts";

const agent = createAgent({
  model: new ChatAnthropic({ model: "claude-sonnet-4-6" }),
  tools: [getOrderStatus, getRefundPolicy],
  systemPrompt: SUPPORT_PROMPT,
});

export async function supportAgent(userInput: string): Promise<string> {
  const result = await agent.invoke({ messages: [{ role: "user", content: userInput }] });
  return result.messages.at(-1)!.text;
}

if (isMain(import.meta.url)) console.log(await supportAgent("Where is my order ORD-1099?"));
