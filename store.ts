// Fake in-memory data and lookups shared by both agents (keeps the demo deterministic).
export type Order = { status: string; eta: string };

export const ORDERS = new Map<string, Order>([
  ["ORD-1042", { status: "Shipped", eta: "2026-05-13" }],
  ["ORD-2099", { status: "Delivered", eta: "2026-05-08" }],
  ["ORD-7777", { status: "Processing", eta: "2026-05-15" }],
]);

export const REFUND_POLICIES = new Map<string, string>([
  ["electronics", "Electronics can be returned within 15 days, unopened."],
  ["clothing", "Clothing can be returned within 30 days with tags attached."],
  ["food", "Food items are non-returnable for safety reasons."],
]);
