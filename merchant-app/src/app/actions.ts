'use server';
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { NextResponse } from 'next/server';

interface RegisterData {
	first_name: string;
    last_name: string;
    country_code: string;
    phone_number: number;
}

interface VerificationCode {
    code: string;
}
export async function registerUser(values:RegisterData){
    const session = await getServerSession(authOptions);

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
       
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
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

export async function registerMerchant(values:RegisterMerchantData){
    const session = await getServerSession(authOptions);
    // console.log(values)

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/merchant/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
       
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

// export async function getPhoneNumberVerificationStatus() {
//     const session = await getServerSession(authOptions);
//     const response = await fetch(`${process.env.API_STAGING_URL}/users/register`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${session?.user.access_token}`
//         },
//         body: JSON.stringify(values),
//     })

export async function getAvailableCountries(){
    const response = await fetch(`${process.env.API_STAGING_URL}/country/available`, {
        headers: {
            'Content-Type': 'application/json',
        },
    });
    // const res_status = rrespons
    const data = await response.json();
    return data;
}

// }
interface CustomResponse {
    error: string
    message: string
    status: number
}

export async function getUserProfile() {
    const session = await getServerSession(authOptions);

    try {

    
        const response = await fetch(
            `${process.env.API_STAGING_URL}/users/`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.user!.access_token}`,
                },
            }
        );
        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
        
}

export async function getUserCountry() {

    const user = await getUserProfile();
    const country = user.message.country;
    return country;
}

export async function getUserCurrency() {
    const user = await getUserProfile();
    const currency = user.message.country.currency;
    return currency;
}

export async function getMyServices() {
    const session = await getServerSession(authOptions);

    try {
        const response = await fetch(
            `${process.env.API_STAGING_URL}/services/get_my_services`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.user!.access_token}`,
                },
            }
        );
        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
    
}

export async function getMerchantProfile() {
    const session = await getServerSession(authOptions);
    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/merchant/get-my-profile`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
        })
       
        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        return result

    }
    catch(error) {
        // return 
        console.error('An error occurred:', error);
        const typedError = error as Error;

        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

export async function getNotificationPreferences() {
    const userProfile = await getMerchantProfile();
    return userProfile.message.settings.notification_preferences;

}

export async function getPhoneVerificationStatus() {
    const session = await getServerSession(authOptions);
    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/users/verification-status/phone`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
        })
       
        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        return result

    }
    catch(error) {
        // return 
        console.error('An error occurred:', error);
        const typedError = error as Error;

        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

export async function sendVerificationCode() {
    const session = await getServerSession(authOptions);
    try{
        const response = await fetch(`${process.env.API_STAGING_URL}/users/verify-request/send-otp`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        // revalidatePath('/')
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        return result

    } catch(error) {
    // return 
        console.error('An error occurred:', error);
        const typedError = error as Error;

        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

export async function submitVerificationCode(values: VerificationCode) {
    const session = await getServerSession(authOptions);
    try{
        const response = await fetch(`${process.env.API_STAGING_URL}/users/submit-otp`, {
            method:'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values)
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
        
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }
        revalidatePath('/')
        return result

    } catch(error) {
    // return 
        console.error('An error occurred:', error);
        const typedError = error as Error;

        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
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
export async function createService(values:CreateService){
    const session = await getServerSession(authOptions);
    // console.log(values)

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/services/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/profile/services')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

type UpdateService={
    service_name: string;
    duration_minutes: number;
    out_call: boolean;
    description: string;
    price: Price
}
export async function updateService(values:UpdateService, id: string){
    const session = await getServerSession(authOptions);
    // console.log(values)

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/services/update/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {
            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/profile/services')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

export async function deleteService(service_id:string){
    const session = await getServerSession(authOptions);
    // console.log(values)

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/services/delete/${service_id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/profile/services')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}

interface MerchantBasicInfo {
    name: string;
    username: string;
    profession: string;
    bio: string;
}

export async function updateMerchantBasicInfo(values:MerchantBasicInfo){
    const session = await getServerSession(authOptions);

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/merchant/update/basic-info`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
       
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/profile')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}
export async function updateMerchantLocationInfo(values:Location){
    const session = await getServerSession(authOptions);

    try {
        const response = await fetch(`${process.env.API_STAGING_URL}/merchant/update/location-info`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session?.user.access_token}`
            },
            body: JSON.stringify(values),
        })

        if (!response.ok) {

            const errorResponse = await response.json();
            const errorMessage = errorResponse.error || `Request failed with status ${response.status}`;
       
            const result = {
                error: true,
                message: errorMessage,
                status: response.status
            }
            return result
        }
        
        const data = await response.json();
        const result = {
            error: false,
            message: data,
            status: response.status
        }

        revalidatePath('/profile')
        return result
    }
    catch (error) {
        console.error('An error occurred:', error);
        const typedError = error as Error;
        
        // Fallback error message in case the error is not from the API response
        // Since we might not have a status code in this case, use 500 as a fallback
        const result = {
            error: true,
            message: typedError.message,
            status: 500
        }
        return result
    }
}