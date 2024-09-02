/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        GOOGLE_MAPS_KEY: process.env.GOOGLE_MAPS_KEY
    }
};

export default nextConfig;
