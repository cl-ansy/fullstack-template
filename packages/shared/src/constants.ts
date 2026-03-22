export const PLAN_TYPES = ["free", "pro"] as const;

export const SUBSCRIPTION_STATUSES = [
  "active",
  "cancelled",
  "expired",
  "trialing",
] as const;

export const FREE_PLAN_LIMITS = {
  maxItems: 10,
} as const;
