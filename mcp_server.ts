// MCP server exposing one tool used by agent_instrumented.ts.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({ name: "ShopEasy Shipping", version: "1.0.0" });

server.registerTool(
  "get_shipping_options",
  { description: "Return available shipping methods with delivery times and costs." },
  async () => ({
    content: [
      {
        type: "text",
        text:
          "Standard (3-5 days, free on orders over $50), " +
          "Express (1-2 days, $12.99), " +
          "Overnight (next business day, $24.99).",
      },
    ],
  }),
);

await server.connect(new StdioServerTransport());
