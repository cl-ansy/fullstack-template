import type { PLAN_TYPES, SUBSCRIPTION_STATUSES } from "./constants";

export type PlanType = (typeof PLAN_TYPES)[number];
export type SubscriptionStatus = (typeof SUBSCRIPTION_STATUSES)[number];

export type User = {
  id: string;
  email: string;
  name: string | null;
  createdAt: Date;
};

export type UserSubscription = {
  id: string;
  userId: string;
  plan: PlanType;
  status: SubscriptionStatus;
  trialEndsAt: Date | null;
  currentPeriodEndsAt: Date | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type Item = {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};
