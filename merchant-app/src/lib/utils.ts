import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {Stripe} from 'stripe';


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL}${path}`
}

export function resolveStripeDashboardTypeParam(stripeDashboardType: {}): Stripe.AccountCreateParams.Controller.StripeDashboard.Type {
  // if (stripeDashboardType === 'none') {
  //   return 'none';
  // } else if (stripeDashboardType === 'express') {
  //   return 'express';
  // } else {
  //   return 'full';
  // }
  return 'none';
}
export function resolveControllerParams({
  feePayer,
  paymentLosses,
  stripeDashboardType,
}: {
  feePayer: {};
  paymentLosses: {};
  stripeDashboardType: {};
}): Stripe.AccountCreateParams.Controller {
  return {
    fees: {
      payer: 'application',
    },
    losses: {
      payments: 'stripe',
    },
    stripe_dashboard: {
      type: resolveStripeDashboardTypeParam(stripeDashboardType),
    },
    requirement_collection: 'stripe',
  };
}
