'use server';
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

interface RegisterData {
    first_name: string;
    last_name: string;
    country_code: string;
    phone_number: number;
}

interface VerificationCode {
    code: string;
}

async function checkAuth() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.access_token) {
        throw new Error("Unauthorized");
    }
    return session;
}

export async function registerUser(values: RegisterData) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/');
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

interface Coordinates {
    latitude: number;
    longitude:number;
}
interface Currency {
    code: string;
    symbol: string;
    name: string;
}

interface Country {
    name: string;
    code: string;
    dialing_code: String;
    currency: Currency;
}

interface Location {
    street_address?:string;
    city: string;
    coordinates: Coordinates;
    country: Country;
}

interface RegisterMerchantData {
    name:string;
    profession: string;
    username:string;
    location: Location
    bio:string;
}

export async function registerMerchant(values: RegisterMerchantData) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/merchant/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/');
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

interface Price{
    currency:Currency;
    amount: string;
}

interface CreateService {
    service_name: string;
    duration_minutes: number;
    description: string;
    price: Price
}
export async function createService(values: CreateService) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/services/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/profile/services');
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

type UpdateService={
    service_name: string;
    duration_minutes: number;
    out_call: boolean;
    description: string;
    price: Price
}
export async function updateService(values: UpdateService, id: string) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/services/update/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/profile/services');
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

export async function deleteService(service_id: string) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/services/delete/${service_id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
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
        revalidatePath('/profile/services');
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

interface MerchantBasicInfo {
    name: string;
    username: string;
    profession: string;
    bio: string;
}

export async function updateMerchantBasicInfo(values: MerchantBasicInfo) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/merchant/update/basic-info`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/profile');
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

export async function updateMerchantLocationInfo(values: Location) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/merchant/update/location-info`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values),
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
        revalidatePath('/profile');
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

export async function sendVerificationCode() {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/users/verify-request/send-otp`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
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

export async function submitVerificationCode(values: VerificationCode) {
    const session = await checkAuth();

    try {
        const response = await fetch(`${process.env.API_URL}/users/submit-otp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.user.access_token}`
            },
            body: JSON.stringify(values)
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
        revalidatePath('/');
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

export async function getAvailableCountries() {
    const response = await fetch(`${process.env.API_URL}/country/available`, {
      headers: { 'Content-Type': 'application/json' },
    });
    return await response.json();
  }
  
  export async function getUserProfile() {
    const session = await getServerSession(authOptions);
  
    try {
      const response = await fetch(
        `${process.env.API_URL}/users/`,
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
  
  export async function getUserCountry() {
    const user = await getUserProfile();
    return user.message.country;
  }
  
  export async function getUserCurrency() {
    const user = await getUserProfile();
    return user.message.country.currency;
  }
  
  export async function getMyServices() {
    const session = await getServerSession(authOptions);
  
    try {
      const response = await fetch(
        `${process.env.API_URL}/services/get_my_services`,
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
  
  export async function getMerchantProfile() {
    const session = await getServerSession(authOptions);
    try {
      const response = await fetch(`${process.env.API_URL}/merchant/get-my-profile`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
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
      return {
        error: false,
        message: data,
        status: response.status
      };
    } catch(error) {
      console.error('An error occurred:', error);
      return {
        error: true,
        message: (error as Error).message,
        status: 500
      };
    }
  }
  
  export async function getNotificationPreferences() {
    const userProfile = await getMerchantProfile();
    return userProfile.message.settings.notification_preferences;
  }
  
  export async function getPhoneVerificationStatus() {
    const session = await getServerSession(authOptions);
    try {
      const response = await fetch(`${process.env.API_URL}/users/verification-status/phone`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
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
      return {
        error: false,
        message: data,
        status: response.status
      };
    } catch(error) {
      console.error('An error occurred:', error);
      return {
        error: true,
        message: (error as Error).message,
        status: 500
      };
    }
  }

  
  export async function updateMerchantAvailability(payload: any){
    const session = await getServerSession(authOptions);
    try {
      const response = await fetch(`${process.env.API_URL}/merchant/update/availability`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
        body: JSON.stringify(payload)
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
      revalidatePath('/profile/services');
      return {
        error: false,
        message: data,
        status: response.status
      };
    } catch(error) {
      console.error('An error occurred:', error);
      return {
        error: true,
        message: (error as Error).message,
        status: 500
      };
    }
  }

// const s3 = new S3Client({
//     region: process.env.AWS_BUCKET_REGION!,
//     credentials: {
//         accessKeyId: process.env.AWS_ACCESS_KEY!,
//         secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
//     },
// });

export async function getSignedServiceFileUrl() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return {"Error":"Not Authenticated"}
    }

    const result = await fetch(`${process.env.API_URL}/file-uploads/signed-url/service/`,{
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
    })
    const signedUrl = await result.json();

    return {success: {url:signedUrl.url}}
}

export async function getSignedProfileImageFileUrl() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return {"Error":"Not Authenticated"}
    }

    const result = await fetch(`${process.env.API_URL}/file-uploads/signed-url/profile-image/`,{
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
    })
    const signedUrl = await result.json();

    return {success: {url:signedUrl.url}}
}
export async function getSignedIntroVideoFileUrl() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return {"Error":"Not Authenticated"}
    }

    const result = await fetch(`${process.env.API_URL}/file-uploads/signed-url/intro-video/`,{
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user.access_token}`
        },
    })
    const signedUrl = await result.json();

    return {success: {url:signedUrl.url}}
}

export async function uploadProfileImage(payload: string) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return {"Error":"Not Authenticated"}
    }

    const body = {
      profile_picture_url: payload
    }

    const response = await fetch(`${process.env.API_URL}/merchant/update/profile-picture-url`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user.access_token}`
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errorResponse = await response.json();
        console.log(JSON.stringify(errorResponse), "Error Response")
        return {
          error: true,
          message: errorResponse.error || `Request failed with status ${response.status}`,
          status: response.status
        };
    }

    const data = await response.json();
    revalidatePath('/profile');
    return {
      error: false,
      message: data,
      status: response.status
    }
}

export async function uploadIntroVideoUrl(payload: string) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return {"Error":"Not Authenticated"}
    }

    const body = {
      intro_video_url: payload
    }

    const response = await fetch(`${process.env.API_URL}/merchant/update/intro-video-url`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user.access_token}`
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errorResponse = await response.json();
        console.log(JSON.stringify(errorResponse), "Error Response")
        return {
          error: true,
          message: errorResponse.error || `Request failed with status ${response.status}`,
          status: response.status
        };    
    }

    const data = await response.json();
    revalidatePath('/profile/media');
    return {
      error: false,
      message: data,
      status: response.status
    }
}

export async function updatePhoneNumber(payload:string) {

  const session = await checkAuth();
  const body = {
    phone_number: payload
  }
  try {
    const response = await fetch(`${process.env.API_URL}/users/update/phone-number`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.user.access_token}`
        },
        body: JSON.stringify(body),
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

// export async function createStripeAccount() {
// }

// , {
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
// console.log(stripe,'STRIPE')
// console.log('STRIPE SECRET KEY', process.env.STRIPE_SECRET_KEY)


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
import {stripe} from '@/lib/stripe';
import { resolveControllerParams } from "@/lib/utils";
export async function createStripeAccount(payload:BusinessFormData){
    // 'use server';

    const session = await checkAuth();
    // console.log('server', session);
    console.log(session, 'SESSION IN CREATE STRIPE METHOD')
    console.log(payload, 'PAYLOAD IN CREATE STRIPE METHOD')
    const account = await stripe.accounts.create({
        country: payload.country,
        business_type: 'individual',
        business_profile: {
          name: payload.businessName ,
        },
        email: payload.email,
        controller: resolveControllerParams({
          feePayer: 'application',
          paymentLosses: 'stripe',
          stripeDashboardType: 'none'
        }),
            capabilities: {
            card_payments: {
                requested: true,
            },
            transfers: {
                requested: true,
            },
            },
    })
    const payments_account = {
      provider: 'stripe',
      account_id: account.id
    }
    await fetch(`${process.env.API_URL}/stripe/update/account/id`, {
      method:'PUT',
        headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.access_token}`
      },
      body: JSON.stringify(payments_account)
    })
    // const result = await res.json();

    
    // console.log('Created stripe account', account.id);

}