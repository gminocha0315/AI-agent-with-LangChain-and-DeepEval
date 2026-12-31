# AI agent with LangChain and DeepEval

A small customer-support agent that looks up orders, and a test that has a second AI model grade its replies. Claude writes the replies and GPT-4o judges them.
 All orders and policies are made-up sample data.

<img src="images/1-how-it-fits-together.png" width="640" alt="How the agent and its test fit together: the test runs the instrumented agent, Claude writes the reply, and GPT-4o grades it 0.70 against a pass mark of 0.70">

## What is in here

| File | Purpose |
|---|---|
| `agent_plain.ts` | The simplest agent: Claude with two tools |
| `agent_instrumented.ts` | The same agent, plus a tool loaded over MCP and step recording with DeepEval |
| `evals/test_TaskCompletion.ts` | Asks the instrumented agent a question and has GPT-4o score the reply |
| `tools.ts` | The order status and refund policy tools, and the agent's instructions |
| `mcp_server.ts` | MCP server with the shipping options tool; `agent_instrumented.ts` starts it |
| `store.ts` | Sample orders and refund policies |
| `main.ts` | Helper that detects when a file is run directly |

## Setup

You need Node.js 22 or later, an Anthropic API key, and an OpenAI API key with credit. The OpenAI key is only used by the evaluation.

```bash
git clone https://github.com/gminocha0315/AI-agent-with-LangChain-and-DeepEval.git
cd AI-agent-with-LangChain-and-DeepEval
npm install
cp .env.example .env   # then add your keys; never commit this file
```

In Windows PowerShell, use `Copy-Item .env.example .env`. If PowerShell blocks `npm`, use `npm.cmd`.

## Run the agents

```bash
npm run agent_plain
npm run agent_instrumented
```

- `agent_plain` asks about ORD-1099, which is not in the sample data, so it should say the order cannot be found.
- `agent_instrumented` asks about ORD-1042 and should report it as shipped.

## Run the evaluation

```bash
npm run eval:TaskCompletion
```

A score of 0.7 or higher passes. Scores vary between runs, so one just below 0.7 does not mean the setup is broken. Each run uses a small amount of paid API credit.

## How the agent answers a question

<img src="images/2-inside-an-ai-agent.png" width="640" alt="What happens inside an AI agent: Claude picks a tool, LangChain runs it, Claude reads the result and writes the reply">
