import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    output: 'standalone',
    redirects: async () => [
        // Links that were shared before the page was renamed.
        {source: '/active-consolidations', destination: '/event-splits', permanent: true},
    ],
    experimental: {
        serverActions: {
            bodySizeLimit: '15mb',
        },
        webpackMemoryOptimizations: true,
    },
};

export default nextConfig;
