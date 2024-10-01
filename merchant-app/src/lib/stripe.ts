// import { getServerSession } from 'next-auth';
import Stripe from 'stripe';
// import { authOptions } from './auth';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
// , {
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
// console.log(stripe,'STRIPE')
// console.log('STRIPE SECRET KEY', process.env.STRIPE_SECRET_KEY)
function resolveStripeDashboardTypeParam(stripeDashboardType: {}): Stripe.AccountCreateParams.Controller.StripeDashboard.Type {
    // if (stripeDashboardType === 'none') {
    //   return 'none';
    // } else if (stripeDashboardType === 'express') {
    //   return 'express';
    // } else {
    //   return 'full';
    // }
    return 'none';
  }
function resolveControllerParams({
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
  

  type BusinessFormData = {
    email: string;
    // businessType: string;
    businessName: string;
    country: string;
    // stripeDashboardType: string;
    // paymentLosses: number | string; // Assuming this could be either a number or string
    // feePayer: string;
    redirect: boolean;
  };

// export async function createStripeAccount(payload:BusinessFormData){
//     // 'use server';

//     // const session = await getServerSession(authOptions);
//     // console.log(session, 'SESSION IN CREATE STRIPE METHOD')
//     // console.log(payload, 'PAYLOAD IN CREATE STRIPE METHOD')
//     const account = await stripe.accounts.create({
//         country: payload.country,
//         business_type: 'individual',
//         business_profile: {
//           name: payload.businessName ,
//         },
//         email: payload.email,
//         controller: resolveControllerParams({
//           feePayer: 'application',
//           paymentLosses: 'stripe',
//           stripeDashboardType: 'none'
//         }),
//             capabilities: {
//             card_payments: {
//                 requested: true,
//             },
//             transfers: {
//                 requested: true,
//             },
//             },
//     })
      
//     console.log('Created stripe account', account.id);

// }