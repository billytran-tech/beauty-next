import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
// import { getServerSession } from 'next-auth';
// import { authOptions } from '@/lib/auth';

export async function POST(req: Request): Promise<NextResponse> {
  // const session = await getServerSession(authOptions);

  // Get the form data
  const data = await req.formData();

  try {
    const session = await getServerSession(authOptions);
    // Prepare an array to store promises for parallel image uploads
    const uploadPromises: Promise<Response>[] = [];

    // Loop through all the entries
    for (const entry of Array.from(data.entries())) {
      const [key, value] = entry;

      // If the value is a Blob, it's an image
      if (value instanceof Blob) {
        const formData = new FormData();
        formData.append('image', value, value.name);

        // Push the image upload promise to the array
        uploadPromises.push(
          fetch(`${process.env.API_STAGING_URL}/uploads/merchant/profile_image/`, {
            method: 'POST',
            body: formData,
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${session?.user!.access_token}`,
            },
          })
        );
      }
    }

    // Wait for all the image uploads to complete
    const responses = await Promise.all(uploadPromises);
    const urls = [];

    // Check if any of the uploads encountered an error
    for (const response of responses) {
      if (!response.ok) {
        console.error('Failed to upload image. Status:', response.status);
        // Handle error, e.g., show an error message or retry the upload.
        return new NextResponse(JSON.stringify({ error: 'Error uploading images' }), {
          status: response.status,
          headers: {
            'Content-Type': 'application/json',
          },
        });
      }
      if (response.ok) {
        const responseData = await response.json();
        urls.push(responseData);
        // console.log(responseData.data. url, 'responseData.data.url')
      }
    }

    // All uploads were successful, return success response
    return new NextResponse(JSON.stringify({ success: true, data: urls}), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error uploading images:', error);
    // Handle error, e.g., show an error message or retry the upload.
    return new NextResponse(JSON.stringify({ error: 'Error uploading images' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
