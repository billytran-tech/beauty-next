import { NextResponse } from 'next/server';
export async function GET() {
  try {

    return NextResponse.redirect(`${process.env.AUTH0_ISSUER}/v2/logout?client_id=${process.env.AUTH0_CLIENT_ID}&returnTo=${process.env.NEXTAUTH_URL}`);
     
  } catch (error) {
    console.error('An error occurred:', error);

    const typedError = error as Error;
    // Return a custom error response with a JSON payload
    return NextResponse.json({ error: `An error occurred: ${typedError.message}` }, { status: 500 });
  }
}