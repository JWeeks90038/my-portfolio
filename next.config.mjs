/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/projects',
        destination: '/apps',
        permanent: true,
      },
      {
        source: '/footage',
        destination: '/case-studies',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;