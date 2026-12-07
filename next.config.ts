import type { NextConfig } from 'next';

const config: NextConfig = {
  devIndicators: false,
  // Lets a phone on the same Wi-Fi open the development server.
  allowedDevOrigins: ['192.168.*.*'],
  // The form sends the customer's photos, already shrunk by their browser.
  experimental: { serverActions: { bodySizeLimit: '20mb' } },
};

export default config;
