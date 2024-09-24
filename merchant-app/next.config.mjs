/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        GOOGLE_MAPS_KEY: process.env.GOOGLE_MAPS_API_KEY
    },
    images: {
        remotePatterns: [
            {
              protocol: 'https',
              hostname: process.env.AWS_BUCKET_NAME + '.s3.amazonaws.com',
              port: '',
            },
            {
                protocol: 'https',
                hostname: 'suavmedia.blob.core.windows.net'
            }
        ]
    },
};

export default nextConfig
