import type {NextConfig} from 'next';
import {initOpenNextCloudflareForDev} from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
const config:NextConfig={images:{remotePatterns:[{protocol:'https',hostname:'images.unsplash.com'},{protocol:'https',hostname:'thumb.wikimedia.org'},{protocol:'https',hostname:'upload.wikimedia.org'}]}};
export default config;
