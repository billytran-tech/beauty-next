'use server';
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

async function checkAuth() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.access_token) {
      throw new Error("Unauthorized");
    }
    return session;
  }
 
interface NewBooking { 
    service_id: string;
    appointment_date: {
        date: string;
    }

}
export async function createNewBooking(username:string, payload: NewBooking) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/bookings/create`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.user?.access_token}`
          },
          body: JSON.stringify(payload),
        });
    
        if (!response.ok) {
          const errorResponse = await response.json();
          return {
            error: true,
            message: errorResponse.error || `Request failed with status ${response.status}`,
            status: response.status
          };
        }
    
        const data = await response.json();
        // revalidatePath('/');
        return {
          error: false,
          message: data,
          status: response.status
        };
      } catch (error) {
        console.error('An error occurred:', error);
        return {
          error: true,
          message: error instanceof Error ? error.message : 'An unknown error occurred',
          status: 500
        };
      }
}

export async function revalidateBooking() {
  revalidatePath('/bookings');
  return;
}

export async function getPaymentSession(session_id:string) {
  const session = await checkAuth();
  const response = await fetch(`${process.env.API_URL}/stripe/session_status/${session_id}`, {
    headers: {
      'Content-Type':'application/json',
      Authorization: `Bearer ${session?.user?.access_token}`
    }
  })
  const data = await response.json();
  return data
}