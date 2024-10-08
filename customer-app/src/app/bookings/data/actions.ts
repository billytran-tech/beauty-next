'use server';

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function checkAuth() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.access_token) {
      throw new Error("Unauthorized");
    }
    return session;
  }
  
export async function getMyBookings() {
    
    const session = await checkAuth();
    try {
      const response = await fetch(
        `${process.env.API_URL}/bookings/customer/my-bookings`,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.user.access_token}`,
          },
        }
      );
  
      if (!response.ok) {
        const errorResponse = await response.json();
        return {
          error: true,
          message: errorResponse.error || `Request failed with status ${response.status}`,
          status: response.status
        };
      }
  
      const data = await response.json();
      return {
        error: false,
        message: data,
        status: response.status
      };
    } catch (error) {
      console.error('An error occurred:', error);
      return {
        error: true,
        message: (error as Error).message,
        status: 500
      };
    }
  }
export async function CancelBooking(booking_id:string) {
    
    const session = await checkAuth();
    try {
      const response = await fetch(
        `${process.env.API_URL}/bookings/cancel/${booking_id}`,
        {
        method:'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.user.access_token}`,
          },
        }
      );
  
      if (!response.ok) {
        const errorResponse = await response.json();
        return {
          error: true,
          message: errorResponse.error || `Request failed with status ${response.status}`,
          status: response.status
        };
      }
  
      const data = await response.json();
      revalidatePath('/bookings');
      return {
        error: false,
        message: data,
        status: response.status
      };
    } catch (error) {
      console.error('An error occurred:', error);
      return {
        error: true,
        message: (error as Error).message,
        status: 500
      };
    }
  }

export async function CreateCheckoutSession(booking_id:string) {
    const session = await checkAuth();
    const result = await fetch(`${process.env.API_URL}/stripe/checkout_session/${booking_id}`,{
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.user.access_token}`,
          },
    })
    const data = await result.json();
    return data.client_secret;
}

