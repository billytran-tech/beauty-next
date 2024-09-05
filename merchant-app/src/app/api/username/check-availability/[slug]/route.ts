import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  {params}: {params: {slug: string}}
) {
  const username = params.slug;
  try {
    const res = await fetch(`${process.env.API_STAGING_URL}/username/${username}`, {
      headers: {
        accept: 'application/json',
      },
      // next: {revalidate:60},
      cache: 'no-store'
    });

    if (!res.ok) {
      // Handle non-2xx response
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();
    // console.log(data);
    return NextResponse.json({ data });
  } catch (error) {
    console.error('An error occurred:', error);

    const typedError = error as Error;
    // Return a custom error response with a JSON payload
    return NextResponse.json({ error: `An error occurred: ${typedError.message}` }, { status: 500 });
  }
}