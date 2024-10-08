/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        GOOGLE_MAPS_KEY: process.env.GOOGLE_MAPS_API_KEY,
    },
    images: {
        remotePatterns: [
            {
              protocol: 'https',
              hostname: 'suavmedia.blob.core.windows.net',
              port: '',
            },
        ]
    },
    experimental: {
        missingSuspenseWithCSRBailout: false
    }
};

export default nextConfig;
