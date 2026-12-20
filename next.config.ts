import type {NextConfig} from 'next';
import {initOpenNextCloudflareForDev} from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
const config:NextConfig={images:{remotePatterns:[{protocol:'https',hostname:'images.unsplash.com'}]}};
export default config;
