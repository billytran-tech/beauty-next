import * as React from "react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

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


export async function getServices() {
  const response = await fetch(`${process.env.API_URL}/services/search-services`);
  const result = await response.json();
  return result;
}

export async function getMerchantByUsername(username:string) {
  const response = await fetch(`${process.env.API_URL}/merchant/username/${username}`)
  const result = await response.json();
  return result;
}

export async function getServiceById(id:string) {
  const response = await fetch(`${process.env.API_URL}/services/get/${id}`);
  const result = await response.json();
  return result;

}