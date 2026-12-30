import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { ORDERS, REFUND_POLICIES } from "./store.ts";

export const getOrderStatus = tool(
  async ({ order_id }) => {
    const order = ORDERS.get(order_id.toUpperCase());
    if (!order) return `No order found with ID ${order_id}.`;
    return `Order ${order_id} is ${order.status}. ETA: ${order.eta}.`;
  },
  {
    name: "get_order_status",
    description: "Look up the shipping status of an order by its ID.",
    schema: z.object({ order_id: z.string() }),
  },
);

export const getRefundPolicy = tool(
  async ({ category }) =>
    REFUND_POLICIES.get(category.toLowerCase()) ??
    `No refund policy on file for '${category}'.`,
  {
    name: "get_refund_policy",
    description: "Return the refund policy for a product category.",
    schema: z.object({ category: z.string() }),
  },
);

export const SUPPORT_PROMPT =
  "You are a friendly customer-support agent. " +
  "Use the available tools to answer order and refund questions. " +
  "Keep replies short and helpful.";
